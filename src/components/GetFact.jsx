import { useRef, useState } from "react";

export default function GetFact() {
    const [loading,setLoading]=useState(false)
    const numberRef=useRef()
    const [Fact,setFact]=useState()
    const fetchFact = async() => {
        setLoading(true)
        const number=numberRef.current.value
        const res=await fetch(`http://number-trivia.com/${number}`)
        setLoading(false)
        const data=await res.text()
        
        setFact(data)

        
    }
   
if(loading)
{
    return <div>Loading</div>
}
    return (
    <div className="row justify-content-center">
        
        <div className="col-12 col-md-8 col-lg-6">
            <div className="card text-center">
                <div className="card-header">
                    Featured
                </div>

                <div className="card-body">
                    <input type="number"  ref={numberRef}  className="form-control w-50 align-self-center" placeholder="Enter a number" />

                    <p className="card-text mt-5 text-center">
                    {Fact}
                    </p>
                    <button className="btn btn-primary" onClick={fetchFact}>
                        Get Fact
                    </button>
                </div>
            </div>
        </div>

        
    


        
    </div>
    );
}

