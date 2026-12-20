export function Message({ msg }) {
  return (
    <>
      {msg && (
        <p>
          <strong>{msg}</strong>
        </p>
      )}
    </>
  );
}
