import { useState } from 'react';
import { HookProfileForm } from './components/HookProfileForm';
import { Modal } from './components/Modal';
import { SubmissionsGrid } from './components/SubmissionsGrid';
import { UncontrolledProfileForm } from './components/UncontrolledProfileForm';
import { useFormStore } from './store/formStore';

type ActiveForm = 'uncontrolled' | 'hook' | null;

export default function App() {
  const [activeForm, setActiveForm] = useState<ActiveForm>(null);
  const submissions = useFormStore((state) => state.submissions);
  const lastSubmittedId = useFormStore((state) => state.lastSubmittedId);

  const closeModal = () => {
    setActiveForm(null);
  };

  return (
    <main className="app">
      <section className="hero">
        <div>
          <p className="eyebrow">React Forms</p>
          <h1>Profile submissions</h1>
          <p>
            Submit the same profile data through an uncontrolled form or React
            Hook Form. Successful submissions are stored in Zustand and shown
            below.
          </p>
        </div>
        <div className="actions">
          <button type="button" onClick={() => setActiveForm('uncontrolled')}>
            Open uncontrolled form
          </button>
          <button type="button" onClick={() => setActiveForm('hook')}>
            Open React Hook Form
          </button>
        </div>
      </section>

      <SubmissionsGrid
        submissions={submissions}
        lastSubmittedId={lastSubmittedId}
      />

      {activeForm === 'uncontrolled' && (
        <Modal title="Uncontrolled profile form" onClose={closeModal}>
          <UncontrolledProfileForm onSuccess={closeModal} />
        </Modal>
      )}

      {activeForm === 'hook' && (
        <Modal title="React Hook Form profile" onClose={closeModal}>
          <HookProfileForm onSuccess={closeModal} />
        </Modal>
      )}
    </main>
  );
}
