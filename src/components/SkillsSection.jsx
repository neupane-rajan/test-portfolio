import pythonIcon from 'devicon/icons/python/python-original.svg';
import javascriptIcon from 'devicon/icons/javascript/javascript-original.svg';
import rustIcon from 'devicon/icons/rust/rust-original.svg';
import html5Icon from 'devicon/icons/html5/html5-original.svg';
import css3Icon from 'devicon/icons/css3/css3-original.svg';
import linuxIcon from 'devicon/icons/linux/linux-original.svg';
import gitIcon from 'devicon/icons/git/git-original.svg';
import reactIcon from 'devicon/icons/react/react-original.svg';
import { siteData } from '../data/portfolio';

const skillIcons = [
  { name: 'Python', src: pythonIcon },
  { name: 'JavaScript', src: javascriptIcon },
  { name: 'Rust', src: rustIcon, invertInDark: true },
  { name: 'HTML5', src: html5Icon },
  { name: 'CSS3', src: css3Icon },
  { name: 'Linux', src: linuxIcon },
  { name: 'Git', src: gitIcon },
  { name: 'React', src: reactIcon },
];

export function SkillsSection() {
  return (
    <section id="skills" className="section" aria-labelledby="skills-heading">
      <div className="container">
        <div className="section__header">
          <h2 id="skills-heading" className="section-title">
            {siteData.skillsSection.heading}
          </h2>
          <p className="section__note">{siteData.skillsSection.note}</p>
        </div>

        <ul className="skills-icon-row" aria-label="Programming languages and technologies">
          {skillIcons.map((skill) => (
            <li key={skill.name} className="skills-icon-item">
              <img
                src={skill.src}
                alt={skill.name}
                title={skill.name}
                width="80"
                height="80"
                loading="lazy"
                className={`skills-icon-img${
                  skill.invertInDark ? ' skills-icon-img--invert-dark' : ''
                }`}
              />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
