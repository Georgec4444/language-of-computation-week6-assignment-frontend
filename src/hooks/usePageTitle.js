import { useEffect } from 'react'

const APP_NAME = 'Library Application'

// Sets the browser tab title for the current page, e.g. "Books · Library
// Application", so tabs, history, and bookmarks say which page they are.
export function usePageTitle(pageName) {
  useEffect(() => {
    document.title = pageName ? `${pageName} · ${APP_NAME}` : APP_NAME
  }, [pageName])
}
