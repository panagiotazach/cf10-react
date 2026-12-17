import ClassComponent  from "./components/ClassComponent.tsx";

import FunctionalComponent from "./components/FunctionalComponent.tsx";
import ArrowFunctionalComponent from "./components/ArrowFunctionalComponent.tsx";
import ArrowFunctionalComponentWithProps from "./components/ArrowFunctionalComponentWithProps.tsx";
import ArrowFunctionalComponentWithPropsType from "./components/ArrowFunctionalComponentWithPropsType.tsx";
import Card from "./components/Card.tsx";

function App() {

  return (
      <>
        <ClassComponent />
        <FunctionalComponent />
        <ArrowFunctionalComponent />
        <ArrowFunctionalComponentWithProps title="I am an Arrow Functional Component with Props " />
        <ArrowFunctionalComponentWithProps />
        <ArrowFunctionalComponentWithPropsType
            title="I am an Arrow Functional Component with Props"
            description="Lorem ipsum dolor sit amet, consectetur adipisicing elit.
            Aut ducimus eaque eos quisquam sit. Culpa deleniti facilis optio perferendis reiciendis?"
          />

     <Card
         title="I am an Arrow Functional Component with Props"
         description="Lorem ipsum dolor sit amet, consectetur adipisicing elit. Aliquam blanditiis consectetur
          fuga labore modi non numquam odit omnis quisquam recusandae?"
     >
         <p>This is a Component Composition</p>
         <ClassComponent />
     </Card>

    </>
  )
}

export default App
