type Props = {
  href: string;
  title: string;
  programs: Program[];
}

export type Program = {
  time: string;
  programName: string;
  tvChannel: string
}

function Program({ href, title, programs }: Props) {
  return (
    <div className="columnContainer offers">
      <a href={href}>{title}</a>
      <div className="programContainer">
        {programs.map((program, index) => (
          <div key={index} className="programItem">
            <div className="timeProgram">{program.time}</div>
            <div className="programName">
              {program.programName}
            </div>
            <div className="tvChannel">
              {program.tvChannel}
            </div>
          </div>))}
      </div>
    </div>
  );
}

export default Program