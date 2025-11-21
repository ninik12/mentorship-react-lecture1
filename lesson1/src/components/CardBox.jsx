export default function AnimalCard({title = "satauri", desc = "ragac desc", img = "https://cdn.pixabay.com/photo/2024/05/26/10/15/bird-8788491_1280.jpg"}) {
    return (
        <>
            <div className='card-box'>
                <img className='card-image' src={img} alt="card-image" />
                <h2>{title}</h2>
                <p>{desc}</p>
            </div>
        </>
    )
}