import moment from 'moment/min/moment-with-locales';

type Props = {
  links: Link[];
}

export type Link = {
  href: string;
  title: string;
}

function NewsNavigation({links}: Props) {
  moment.locale("ru");
  return (
    <div className="rowContainer newsLinks">
      {links && links.map((link, index) => (<div key={index} className="shortBlock link"><a href={link.href}>{link.title}</a></div>))}
      <div className="shortBlock time">{moment().format("LLLL")}</div>
    </div>
  );
}

export default NewsNavigation