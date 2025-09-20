import { Suspense } from "react"
import County from "./componants/county"


const countyFrechData = fetch(' https://openapi.programming-hero.com/api/all').then(res => res.json())





function App() {


  return (
    <>
      <h1 className=" font-bold text-center">The All County Name And Photos Details </h1>

      <Suspense fallback={<h1>ALL Countis is Loading....</h1>}>
        <County countyFrechData={countyFrechData}></County>
      </Suspense>

    </>
  )
}

export default App
