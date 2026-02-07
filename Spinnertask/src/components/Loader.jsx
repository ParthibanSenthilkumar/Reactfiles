
import {BounceLoader} from 'react-spinners'

const Loader=()=> {
  return (
    <>
      <div className="app_load d-flex align-items-center justify-content-center m-atuo vh-100 vw-100">
          <BounceLoader
            color="#a3ffa1"
            cssOverride={{}}
            loading
            size={150}
            speedMultiplier={1}
          />
      </div>
    </>

  )
}

export default Loader
