import "./header.css";
import ReactImg from "../../assets/react-core-concepts.png";

function Header() {
  const listOfDynamicValues = ["Fundamental", "Core", "Main"];

  function getRandom(max) {
    return Math.floor(Math.random() * (max + 1));
  }

  let dynamicDescription = listOfDynamicValues[getRandom(2)];

  return (
    <header>
      <h1>React Essentials</h1>
      <img src={ReactImg} alt="react-main-app" />
      <p>
        {dynamicDescription} React concepts you will need for almost any app you
        are going to build!
      </p>
    </header>
  );
}

export default Header;
