var Props = (props) => {
  return (
    <div>
      <h1>Props eg</h1>
      <h1>the faculties aresuper duper</h1>
      <hr />
      <p>department are:</p>
      <ol>
        <li>{props.dept1}</li>
        <li>{props.dept2}</li>
        <li>{props.dept3}</li>
      </ol>
    </div>
  );
};
export default Props;
