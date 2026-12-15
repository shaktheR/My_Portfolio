import { useEffect } from 'react';

/** Applies website_settings (title, description, favicon) to the document head. */
export default function useDocumentMeta({ title, description, favicon }) {
  useEffect(() => {
    if (title) document.title = title;
  }, [title]);

  useEffect(() => {
    if (!description) return;
    let tag = document.querySelector('meta[name="description"]');
    if (!tag) {
      tag = document.createElement('meta');
      tag.setAttribute('name', 'description');
      document.head.appendChild(tag);
    }
    tag.setAttribute('content', description);
  }, [description]);

  useEffect(() => {
    if (!favicon) return;
    const link = document.getElementById('favicon');
    if (link) link.setAttribute('href', favicon);
  }, [favicon]);
}
