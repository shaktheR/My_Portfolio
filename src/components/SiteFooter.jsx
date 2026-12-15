import { useContent } from '../context/ContentContext';

export default function SiteFooter() {
  const { content } = useContent();
  const { footer_text: footer, copyright_text: copyright } = content.settings;
  if (!footer && !copyright) return null;
  return (
    <footer className="border-t border-ink/20">
      <div className="mx-auto flex max-w-page flex-col gap-2 px-5 py-8 text-sm text-ink/75 md:flex-row md:justify-between md:px-10">
        <p>{footer}</p>
        <p>{copyright}</p>
      </div>
    </footer>
  );
}
