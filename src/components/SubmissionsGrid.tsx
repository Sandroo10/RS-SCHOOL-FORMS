import type { FormSubmission } from '../types/forms';

interface SubmissionsGridProps {
  submissions: FormSubmission[];
  lastSubmittedId: string | null;
}

export function SubmissionsGrid({
  submissions,
  lastSubmittedId,
}: SubmissionsGridProps) {
  if (submissions.length === 0) {
    return <p className="emptyState">No submissions yet.</p>;
  }

  return (
    <section className="submissionsGrid" aria-label="Submitted profiles">
      {submissions.map((submission) => (
        <article
          key={submission.id}
          className={`submissionCard ${
            submission.id === lastSubmittedId ? 'newSubmission' : ''
          }`}
        >
          <img src={submission.imageDataUrl} alt={submission.name} />
          <div>
            <h3>{submission.name}</h3>
            <p>{submission.formKind}</p>
            <p>
              {submission.age} years old · {submission.gender}
            </p>
            <p>{submission.email}</p>
            <p>{submission.country}</p>
          </div>
        </article>
      ))}
    </section>
  );
}
