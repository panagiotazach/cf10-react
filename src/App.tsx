import ClassComponent  from "./components/ClassComponent.tsx";

import FunctionalComponent from "./components/FunctionalComponent.tsx";
import ArrowFunctionalComponent from "./components/ArrowFunctionalComponent.tsx";
import ArrowFunctionalComponentWithProps from "./components/ArrowFunctionalComponentWithProps.tsx";
import ArrowFunctionalComponentWithPropsType from "./components/ArrowFunctionalComponentWithPropsType.tsx";
import Card from "./components/Card.tsx";
// import Layout from "@/components/Layout.tsx";
import LayoutWithTitle from "@/components/LayoutWithTitle.tsx";
import UserList from "@/components/UserList.tsx";


function App() {

  return (
      <>
          <LayoutWithTitle pageTitle="Home Page">
          {/*<Layout>*/}
              <ClassComponent />
              <FunctionalComponent />
              <ArrowFunctionalComponent />
              <ArrowFunctionalComponentWithProps title="I am an Arrow Functional Component with Props " />
              <ArrowFunctionalComponentWithProps />
              <ArrowFunctionalComponentWithPropsType
                  title="I am an Arrow Functional Component with Props"
                  description="Lorem ipsum dolor sit amet, consectetur adipisicing elit.
            Aut ducimus eaque eos quisquam sit. Culpa deleniti facilis optio perferendis reiciendis?
            Aut ducimus eaque eos quisquam sit. Culpa deleniti facilis optio perferendis reiciendis
            Aut ducimus eaque eos quisquam sit. Culpa deleniti facilis optio perferendis reiciendis
            Aut ducimus eaque eos quisquam sit. Culpa deleniti facilis optio perferendis reiciendis"
              />

              <Card
                  title="I am an Arrow Functional Component with Props"
                  description="Lorem ipsum dolor sit amet, consectetur adipisicing elit. Aliquam blanditiis consectetur
           fuga labore modi non numquam odit omnis quisquam recusandae?
           Aut ducimus eaque eos quisquam sit. Culpa deleniti facilis optio perferendis reiciendis
           Aut ducimus eaque eos quisquam sit. Culpa deleniti facilis optio perferendis reiciendis"
              >
                  <p>This is a Component Composition</p>
              </Card>
              <UserList/>
          {/*</Layout>*/}
          </LayoutWithTitle>

      </>
  )
}

export default App
