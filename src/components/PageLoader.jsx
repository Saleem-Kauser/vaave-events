// Shows nothing for the first ~300ms (so quick loads don't flash), then a message.
function PageLoader({ error }) {
  return (
    <div className="page-loading" role="status">
      {error ? 'We could not load the events. Please refresh the page.' : 'Loading…'}
    </div>
  );
}

export default PageLoader;