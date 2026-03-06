import Loader from 'react-loader-spinner'
import '../styles/Loader.css'

const LoaderComponent = () => {
  return (
    <div className="loader-container" data-testid="loader">
      <Loader type="TailSpin" color="#3B82F6" height={50} width={50} />
    </div>
  )
}

export default LoaderComponent
