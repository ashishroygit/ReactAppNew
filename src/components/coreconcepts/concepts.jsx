import CoreConcepts from "./coreconcepts";
import { CORE_CONCEPTS } from "../data";

function Concepts() {
  return(
    <section id="formatted-section">
      <ul>
        {CORE_CONCEPTS.map((concept) =><CoreConcepts key={concept.title} {...concept}/>)}
      </ul>
    </section>
  );
}

export default Concepts;