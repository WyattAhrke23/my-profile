import GuestbookForm from '../components/GuestbookForm.jsx';
import PageBanner from '../components/PageBanner.jsx';

export default function GuestbookPage() {
  return (
    <section>
      <PageBanner
        title="Guestbook & Survey"
        text="Leave a comment or answer the short survey. Entries are not saved."
      />
      <GuestbookForm />
    </section>
  );
}