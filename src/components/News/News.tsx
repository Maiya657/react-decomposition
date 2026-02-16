import LinksNews from "../LinksNews/LinksNews";
import NewsNavigation, { type Link } from "../NewsNavigation/NewsNavigation";


type NewsProps = {
  items: Item[];
  topLinks: Link[];
};

export type Item = {
  icon?: React.ReactNode;
  text: string;
  link?: string;
}

export default function News({ items, topLinks }: NewsProps) {
  return (
    <div className="columnContainer">
      <NewsNavigation links={topLinks} />

      {items.map((item, index) => (
        <LinksNews key={index}>
          {item.icon && <div className="shortBlockIcon">{item.icon}</div>}
          <div className="shortBlock">
            {item.link ? <a href={item.link}>{item.text}</a> : item.text}
          </div>
        </LinksNews>
      ))}
    </div>
  );
}