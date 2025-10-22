import { useState } from "react";
import TabButton from "./tabbutton";
import { EXAMPLES } from "./data";

function Example() {
  const [isCurrentValue, setNewValue] = useState();

  function handleClick(selectedButton) {
    return setNewValue(selectedButton);
  }

  return (
    <div>
      <section title="Example" id="examples">
        <menu>
          <TabButton
            isSelected={isCurrentValue === "components"}
            onClick={() => handleClick("components")}
          >Components</TabButton>
          <TabButton
            isSelected={isCurrentValue === "props"}
            onClick={() => handleClick("props")}
          >Props</TabButton>
          <TabButton
            isSelected={isCurrentValue === "state"}
            onClick={() => handleClick("state")}
          >State</TabButton>
          <TabButton
            isSelected={isCurrentValue === "jsx"}
            onClick={() => handleClick("jsx")}
          >JSX</TabButton>
        </menu>
        {!isCurrentValue && <p>Please Select A Button</p>}
        {isCurrentValue && 
        <section id='tab-content'>
          <div>
            <h3>{EXAMPLES[isCurrentValue].title}</h3>
            <p>{EXAMPLES[isCurrentValue].description}</p>
            <pre>
              <code>
                {EXAMPLES[isCurrentValue].code}
              </code>
            </pre>
          </div>
          </section>
        }
      </section>
    </div>
  );
}

export default Example;