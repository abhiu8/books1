import Card from "./Card1";

function Cardlist(props) {
    const data = props.products;
    return (
        <>
            {
                data && data.map((p, ind)=>{
                    return <Card {...p} key={ind}/>
                })
            }
            
            
        </>
    )
}
export default Cardlist;