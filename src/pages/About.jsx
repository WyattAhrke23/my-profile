import PageBanner from '../components/PageBanner.jsx';

export default function About() {
  const skills = [
    { name: 'HTML & CSS', level: 'Intermediate' },
    { name: 'JavaScript', level: 'Intermediate' },
    { name: 'React', level: 'Beginner' },
    { name: 'Arduino', level: 'Beginner' },
    { name: 'Cybersecurity', level: 'Learning' },
  ];

  return (
    <section>
      <PageBanner
        title="About Me"
        text="An IT student with a specialization in Cybersecurity, who builds small circuits and websites."
      />

      <p>I am a cybersecurity student at Asia Pacific College, passionate about building small circuits and websites. I enjoy exploring the intersection of hardware and software, and discovering the magic of hacking, and I am always looking for ways to enhance my skills in both areas.</p>

      <h2>Skills</h2>
      <div className="table-wrap">
        <table>
          <caption>My current skills</caption>
          <thead>
            <tr><th scope="col">Skill</th><th scope="col">Level</th></tr>
          </thead>
          <tbody>
            {skills.map((s) => (
              <tr key={s.name}><td>{s.name}</td><td>{s.level}</td></tr>
            ))}
          </tbody>
        </table>
      </div>

      <h2>Contact</h2>
      <p>Email: <a href="mailto:castanareswyatt@gmail.com">castanareswyatt@gmail.com</a></p>
    </section>
  );
}