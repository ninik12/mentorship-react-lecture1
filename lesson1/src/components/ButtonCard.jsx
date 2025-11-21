
export default function ButtonCard({ text, isRounded, bg, size }) {
    return (
        <button style={{
            borderRadius: isRounded ? '30px' : 0,
            background: bg,
            width: size === 'lg' ? '200px' : 'auto',
            height: size === 'lg' ? '20px' : 'auto',
        }}>
            {text}
        </button>
    )
}
