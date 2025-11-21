
export default function HeaderComponent() {
  const links = [
    {
        link: 'Home',
        href: '#'
    },
    {
        link: 'About',
        href: '#'
    },
    {
        link: "Contact",
        href: "#"
    }
  ]
  
    return (
    <>
    <header>
       <nav>
        <ul className="headerUl">
            {links.map((el, id) => (
                <li key={id}><a href={el.href}>{el.link}</a></li>
            ))}
        </ul>
       </nav>
    </header>
    </>
  )
}
