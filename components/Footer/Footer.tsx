import css from './Footer.module.css';

export default function Footer() {
  return (
    <footer className={css.footer}>
      <div className={css.content}>
        <p>© {new Date().getFullYear()} NoteHub. All rights reserved.</p>
        <div className={css.wrap}>
          <p>
            Contact us:
           <a href="mailto:https://notehub-public.goit.study/api/docs/"> notehub-public.goit.study</a>
          </p>
        </div>
      </div>
    </footer>
  );
}
