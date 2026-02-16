type Props = {
  links: Link[];
}

export type Link = {
  href: string;
  title: string;
}

function Navigation({links} : Props) {
  return (
    <div className="rowContainer">
      {links && links.slice(0, 7).map((link, index) => (<div key={index} className="shortBlock link"><a href={link.href}>{link.title}</a></div>))}
      {links.length > 7 && (<div className="shortBlock elseBtn">еще</div>)}
    </div>
  );
}

export default Navigation