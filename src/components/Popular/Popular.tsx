type Props = {
  href: string;
  title: string;
  populars: Popular[];
}

export type Popular = {
  chapterNews: string;
  articleAbout: string;
}

function Popular({ href, title, populars }: Props) {
  return (
    <div className="columnContainer offers">
      <a href={href}>{title}</a>
      <div className="popularContainer">
        {populars.map((popular, index) => (
          <div key={index} className="popularItem">
            <div className="chapterTitle">
              {popular.chapterNews}
            </div>
            <div className="articleAbout">
              {popular.articleAbout}
            </div>
          </div>))}
      </div>
    </div>
  );
}

export default Popular