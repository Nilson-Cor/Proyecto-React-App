interface Props{
    body: string;
}

function Card (props:Props){
    const { body } = props;
    return (
        <div
            className="card"
            style={{
                width:"350px",
        }}
        >
            <div className="card-body">
                
                {body}
            </div>
        </div>
    )
}


export default Card