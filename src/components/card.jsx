import {Bookmark} from 'lucide-react'
let Card =(props)=> {
    return (
      <div className="card">
        <div className="top">
            <img src={props.logo} alt="logo"/>
                <button>Save <Bookmark size={13} /> </button>
        
        </div>
        <div className='center'>
            <h3>{props.company} <span>{props.date}</span></h3>
            <h2>{props.post}</h2>
            <div className='btn'>
                <h4>{props.tag1}</h4>
                <h4>{props.tag2}</h4>
            </div>
        </div>
        <div className='bottom'>
            <div className='fees'><h2>{props.pay}</h2>
            <p>{props.location}</p></div>
            <button>Apply now</button>
        </div>
      </div>
    )
  }
  export default Card