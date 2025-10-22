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
      <section title="example" id="Example">
        <menu>
          <TabButton
            isSelected={isCurrentValue === "components"}
            onClick={() => handleClick("components")}
          />
          <TabButton
            isSelected={isCurrentValue === "props"}
            onClick={() => handleClick("props")}
          />
          <TabButton
            isSelected={isCurrentValue === "state"}
            onClick={() => handleClick("state")}
          />
          <TabButton
            isSelected={isCurrentValue === "jsx"}
            onClick={() => handleClick("jsx")}
          />
        </menu>
        {!isCurrentValue && <p>Please Select A Button</p>}
        {isCurrentValue && 
        <section id='examples'>
          <li>
            <h3>{EXAMPLES[selectedButton].title}</h3>
            <p>{EXAMPLES[selectedButton].description}</p>
            <pre>
              <code>
                {EXAMPLES[selectedButton].code}
              </code>
            </pre>
          </li>
          </section>
        }
      </section>
    </div>
  );
}

export default Example;