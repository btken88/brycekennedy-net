import { useEffect, useMemo, useState } from 'react';
import {
  addDoc,
  collection,
  doc,
  onSnapshot,
  orderBy,
  query,
  serverTimestamp,
  writeBatch,
} from 'firebase/firestore';
import { db } from '../firebase';
import { useAuth } from '../context/AuthContext';
import './Comments.css';

function displayAuthor(comment) {
  return comment.authorName || comment.authorEmail || 'Anonymous';
}

function formatDate(timestamp) {
  if (!timestamp?.toDate) return 'just now';
  return timestamp.toDate().toLocaleDateString(undefined, {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

function CommentItem({ comment, replies, onReply, onDelete, canDelete, userId, depth = 0 }) {
  const [expanded, setExpanded] = useState(true);
  const [replying, setReplying] = useState(false);

  async function handleReply(data) {
    await onReply(data);
    setReplying(false);
  }

  return (
    <article className={`comment-item comment-depth-${Math.min(depth, 2)}`}>
      <button
        type="button"
        className="comment-summary"
        onClick={() => setExpanded(value => !value)}
        aria-expanded={expanded}
      >
        <span className="comment-summary-main">
          <strong>{displayAuthor(comment)}</strong>
          {!expanded && <span className="comment-preview">{comment.text}</span>}
        </span>
        <span className="comment-summary-meta">
          <time dateTime={comment.createdAt?.toDate?.().toISOString()}>
            {formatDate(comment.createdAt)}
          </time>
          <span aria-hidden="true">{expanded ? '⌃' : '⌄'}</span>
        </span>
      </button>

      {expanded && (
        <div className="comment-expanded">
          <p className="comment-text">{comment.text}</p>
          <div className="comment-actions">
            <button
              type="button"
              className="comment-reply-button"
              onClick={() => setReplying(value => !value)}
            >
              {replying ? 'Cancel reply' : 'Reply'}
            </button>
            {canDelete && (
              <button
                type="button"
                className="comment-delete-button"
                onClick={() => onDelete(comment)}
              >
                Delete
              </button>
            )}
          </div>
          {replying && (
            <CommentForm
              tripSlug={comment.tripSlug}
              parentId={comment.id}
              onSubmit={handleReply}
              compact
            />
          )}
          {replies.length > 0 && (
            <div className="comment-replies">
              {replies.map(reply => (
                <CommentItem
                  key={reply.id}
                  comment={reply}
                  replies={reply.children}
                  onReply={onReply}
                  onDelete={onDelete}
                  canDelete={reply.authorId === userId}
                  userId={userId}
                  depth={depth + 1}
                />
              ))}
            </div>
          )}
        </div>
      )}
    </article>
  );
}

function CommentForm({ tripSlug, parentId = null, onSubmit, compact = false }) {
  const [text, setText] = useState('');
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    const trimmedText = text.trim();
    if (!trimmedText) return;

    setSubmitting(true);
    try {
      await onSubmit({ tripSlug, parentId, text: trimmedText });
      setText('');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form className={`comment-form${compact ? ' comment-form-compact' : ''}`} onSubmit={handleSubmit}>
      <label htmlFor={`${parentId ?? 'new'}-comment-text`} className="sr-only">
        {parentId ? 'Write a reply' : 'Write a comment'}
      </label>
      <textarea
        id={`${parentId ?? 'new'}-comment-text`}
        value={text}
        onChange={event => setText(event.target.value)}
        placeholder={parentId ? 'Write a reply…' : 'Add a comment…'}
        rows={compact ? 2 : 3}
        maxLength={2000}
        required
      />
      <button type="submit" className="comment-submit" disabled={submitting || !text.trim()}>
        {submitting ? 'Posting…' : parentId ? 'Post reply' : 'Post comment'}
      </button>
    </form>
  );
}

export default function Comments({ tripSlug }) {
  const { user } = useAuth();
  const [comments, setComments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const commentsQuery = query(
      collection(db, 'trips', tripSlug, 'comments'),
      orderBy('createdAt', 'asc'),
    );
    const unsubscribe = onSnapshot(
      commentsQuery,
      snapshot => {
        setComments(snapshot.docs.map(comment => ({ id: comment.id, ...comment.data() })));
        setLoading(false);
      },
      () => {
        setError('Comments could not be loaded.');
        setLoading(false);
      },
    );
    return unsubscribe;
  }, [tripSlug]);

  const commentTree = useMemo(() => {
    const byParent = new Map();
    comments.forEach(comment => {
      const parentId = comment.parentId || null;
      if (!byParent.has(parentId)) byParent.set(parentId, []);
      byParent.get(parentId).push({ ...comment, tripSlug, children: [] });
    });

    function addChildren(parentComments) {
      return parentComments.map(comment => ({
        ...comment,
        children: addChildren(byParent.get(comment.id) || []),
      }));
    }

    return addChildren(byParent.get(null) || []);
  }, [comments, tripSlug]);

  async function handleSubmit({ tripSlug: commentTripSlug, parentId, text }) {
    setError('');
    try {
      await addDoc(collection(db, 'trips', commentTripSlug, 'comments'), {
        text,
        parentId,
        authorId: user.uid,
        authorName: user.displayName || null,
        authorEmail: user.email || null,
        createdAt: serverTimestamp(),
      });
    } catch {
      setError('Comment could not be posted. Please try again.');
      throw new Error('Comment could not be posted');
    }
  }

  async function handleDelete(comment) {
    if (!user || comment.authorId !== user.uid) return;
    if (!window.confirm('Delete this comment?')) return;

    setError('');
    try {
      const descendants = new Set([comment.id]);
      let foundDescendant = true;
      while (foundDescendant) {
        foundDescendant = false;
        comments.forEach(candidate => {
          if (candidate.parentId && descendants.has(candidate.parentId) && !descendants.has(candidate.id)) {
            descendants.add(candidate.id);
            foundDescendant = true;
          }
        });
      }

      const batch = writeBatch(db);
      descendants.forEach(commentId => {
        batch.delete(doc(db, 'trips', tripSlug, 'comments', commentId));
      });
      await batch.commit();
    } catch {
      setError('Comment could not be deleted. Please try again.');
    }
  }

  return (
    <aside className="comments-sidebar" aria-label="Trip comments">
      <div className="comments-header">
        <div>
          <p className="comments-kicker">Conversation</p>
          <h2>Comments</h2>
        </div>
        <span className="comments-count">{comments.length}</span>
      </div>
      <CommentForm tripSlug={tripSlug} onSubmit={handleSubmit} />
      {error && <p className="comments-error" role="alert">{error}</p>}
      <div className="comments-list">
        {loading && <p className="comments-status">Loading comments…</p>}
        {!loading && commentTree.length === 0 && (
          <p className="comments-status">No comments yet. Start the conversation.</p>
        )}
        {commentTree.map(comment => (
          <CommentItem
            key={comment.id}
            comment={comment}
            replies={comment.children}
            onReply={handleSubmit}
            onDelete={handleDelete}
            canDelete={comment.authorId === user?.uid}
            userId={user?.uid}
          />
        ))}
      </div>
    </aside>
  );
}