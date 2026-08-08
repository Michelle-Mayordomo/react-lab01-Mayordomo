const JsxDemo = () => {
  const name = "Your Name";

  return (
    <>
      {/* This heading demonstrates a JavaScript expression inside JSX. */}
      <h2 className="demo-heading">{name.toUpperCase()}</h2>

      <img
        src="https://via.placeholder.com/150"
        alt="Placeholder"
      />

      <p>
        This demonstrates <strong>JSX syntax</strong>.
      </p>

      <label htmlFor="demo-input">Enter your name:</label>
      <input id="demo-input" type="text" />
    </>
  );
};

export default JsxDemo;