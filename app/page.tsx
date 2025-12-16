'use client';

import { useState } from 'react';
import Image from 'next/image';
import './styles.css';

export default function Home() {
  const [showSkills, setShowSkills] = useState(false);
  const [showEducation, setShowEducation] = useState(false);
  const [showProjects, setShowProjects] = useState(false);
  const [showContact, setShowContact] = useState(false);
  const [showWebsites, setShowWebsites] = useState(false);
  const [showPosters, setShowPosters] = useState(false);

  const handleHome = () => {
    setShowSkills(false);
    setShowEducation(false);
    setShowProjects(false);
  };

  const handleSkills = () => {
    setShowSkills(true);
  };

  const handleEducation = () => {
    setShowEducation(true);
  };

  const handleProjects = () => {
    setShowProjects(true);
  };

  const handleContact = () => {
    setShowContact(!showContact);
  };

  const handleWebsites = () => {
    setShowWebsites(!showWebsites);
  };

  const handlePosters = () => {
    setShowPosters(!showPosters);
  };

  return (
    <div id="screen" className={showSkills ? 'active' : ''}>
      <div id="screen2" className={showEducation ? 'active' : ''}>
        <div id="screen3" className={showProjects ? 'active' : ''}>
          <div id="frame">
            <div id="wor">
              <h3 id="wo" onClick={handleProjects}>WORKS</h3>
            </div>
            <div id="ski">
              <h3 id="sk" onClick={handleSkills}>SKILLS</h3>
            </div>
            <h3 id="con" onClick={handleContact}>CONTACT</h3>
            <div id="contact" style={{ display: showContact ? 'block' : 'none' }}>
              <h3 id="em">emailID@gmail.com</h3>
              <h3 id="ph">1234567890</h3>
            </div>
            <div id="eedu">
              <h3 id="educ" onClick={handleEducation}>EDUCATION</h3>
            </div>

            <h1 id="hello">HI, I'M NIKHIL</h1>
            <h1 id="designer">WEB DESIGNER</h1>
            <Image src="/IMG_8523.JPG" id="photo" alt="Profile" width={250} height={350} />
            <p id="para">
              I'm Nikhil, a passionate web designer with a strong eye for clean design and intuitive user experiences.{' '}
              <br />
              I aim to contribute my skills in HTML, CSS, and modern UI/UX principles{' '}
              <br />
              to create responsive and impactful websites.
            </p>
          </div>

          <div id="skill_frame">
            <h1 id="hom" onClick={handleHome}>X</h1>
            <h1 id="skills">SKILLS</h1>

            <div className="skill-container">
              <div id="h"></div>
              <div id="htmlb">html</div>
              <div id="html">
                <p id="ht">
                  html
                  <br />
                  70%
                </p>
              </div>
              <div id="hd">
                <Image src="/images.png" id="hp" alt="HTML logo" width={40} height={40} />
              </div>
            </div>

            <div className="skill-container">
              <div id="c"></div>
              <div id="cssb">css</div>
              <div id="css">
                <p id="cs">
                  css
                  <br />
                  70%
                </p>
              </div>
              <div>
                <Image
                  src="/CSS-Logo-PNG-Symbol-for-Web-Development-Transparent-jpg.png"
                  id="cp"
                  alt="CSS logo"
                  width={70}
                  height={70}
                />
              </div>
            </div>

            <div className="skill-container">
              <div id="j"></div>
              <div id="jsb">js</div>
              <div id="js">
                <p id="jss">
                  js
                  <br />
                  40%
                </p>
              </div>
              <div>
                <Image src="/js.png" id="jp" alt="JavaScript logo" width={90} height={90} />
              </div>
            </div>

            <div className="skill-container">
              <div id="f"></div>
              <div id="figmab">figma</div>
              <div id="figma">
                <p id="fi">
                  figma
                  <br />
                  80%
                </p>
              </div>
              <div>
                <Image src="/figma.png" id="fp" alt="Figma logo" width={50} height={50} />
              </div>
            </div>
          </div>

          <div id="edu_frame">
            <h1 id="ho" onClick={handleHome}>X</h1>
            <Image src="/line.svg" id="line" alt="Line" width={100} height={100} />
            <h1 id="edu">EDUCATION JOURNEY</h1>
            <p id="bt">
              I'm currently studying at SJCET,Palai,{' '}
              <br />
              pursuing my B.Tech, and{' '}
              <br />
              I've maintained an aggregate of around 7.68 CGPA{' '}
              <br />
              so far.
            </p>
            <p id="sh">
              I studied at S H MOUNT,kottayam,{' '}
              <br />
              pursuing my 12th, and{' '}
              <br />
              I've obtained an aggregate of around 87%.{' '}
              <br />
            </p>
            <p id="hc">
              I'm studied at HCVS,kottayam,{' '}
              <br />
              pursuing my 10th, and{' '}
              <br />
              I've obtained an aggregate of around 87%.{' '}
              <br />
            </p>
            <div id="edu_ball"></div>
          </div>

          <div id="project_frame">
            <h1 id="px" onClick={handleHome}>X</h1>
            <h1 id="proj">My Works</h1>
            <div id="task_bar">
              <h1 id="websites" onClick={handleWebsites}>Websites</h1>
              <h1 id="Posters" onClick={handlePosters}>Posters</h1>
              <div id="webTask">
                <div id="posTask">
                  <div id="task_bar_button" className={showWebsites || showPosters ? 'active' : ''}>button</div>
                </div>
              </div>
            </div>
            <div id="web_box" className={showWebsites ? 'active' : ''}>
              <div id="jalam">
                <div className="detail_box">
                  <h5 className="project_title">Project Jalam</h5>
                  <p className="project_detail">
                    Jalam is a smart water monitoring system that tracks real-time water usage using flow sensors,
                    displays consumption via a user-friendly interface, and automatically generates accurate bills to
                    promote efficient water management.
                  </p>
                </div>
              </div>
              <div id="wedding">
                <div className="detail_box">
                  <h5 className="project_title">Appu wedding Planner</h5>
                  <p className="project_detail">
                    Helping love stories find their perfect venue, menu, and mood. The website mirrors that magic—easy
                    to navigate, gentle on the eyes, and quick to say 'I do' to your ideas
                  </p>
                </div>
              </div>
              <div id="portfolio">
                <div className="detail_box">
                  <h5 className="project_title">Portfolio</h5>
                  <p className="project_detail">
                    This portfolio started as a simple challenge—to make something cool with just the basics.
                  </p>
                </div>
              </div>
              <div id="profile">
                <div className="detail_box">
                  <h5 className="project_title">profile</h5>
                  <p className="project_detail">
                    This profile was my self-imposed bootcamp—no frameworks, no libraries, just raw HTML and CSS.
                  </p>
                </div>
              </div>
            </div>

            <div id="post_box" className={showPosters ? 'active' : ''}>
              <div id="poster_1" className="post">
                <div className="detail_box_post">
                  <h5 className="poster_title">ElectroCode</h5>
                  <p className="poster_detail">
                    ElectroCode: A student-powered coding battleground where ideas crash into reality before the pizza
                    runs out
                  </p>
                </div>
              </div>

              <div id="poster_2" className="post">
                <div className="detail_box_post">
                  <h5 className="poster_title">Market Yourself</h5>
                  <p className="poster_detail">
                    Market Yourself: Your launchpad from campus to career—honing skills, building confidence, and
                    turning placement jitters into job offers.
                  </p>
                </div>
              </div>

              <div id="poster_3" className="post">
                <div className="detail_box_post">
                  <h5 className="poster_title">HANUMANKIND</h5>
                  <p className="poster_detail">
                    More than a concert – a cultural moment. HanuMankind x Mercedes-Benz x Apple.
                  </p>
                </div>
              </div>

              <div id="poster_4" className="post">
                <div className="detail_box_post">
                  <h5 className="poster_title">Certificate</h5>
                  <p className="poster_detail">
                    The hackathon certificate design blends futuristic tech motifs with sleek minimalism—think glitch-art
                    accents, embedded QR verification, and a color palette that pops like a terminal on a dark IDE.
                  </p>
                </div>
              </div>

              <div id="poster_5" className="post">
                <div id="pos_5" className="detail_box_post">
                  <h5 className="poster_title">Certificate</h5>
                  <p className="poster_detail">
                    The hackathon certificate design blends futuristic tech motifs with sleek minimalism—think glitch-art
                    accents, embedded QR verification, and a color palette that pops like a terminal on a dark IDE.
                  </p>
                </div>
              </div>

              <div id="poster_6" className="post">
                <div className="detail_box_post">
                  <h5 className="poster_title">Certificate</h5>
                  <p className="poster_detail">
                    The hackathon certificate design blends futuristic tech motifs with sleek minimalism—think glitch-art
                    accents, embedded QR verification, and a color palette that pops like a terminal on a dark IDE.
                  </p>
                </div>
              </div>

              <div id="poster_7" className="post">
                <div className="detail_box_post">
                  <h5 className="poster_title">Certificate</h5>
                  <p className="poster_detail">
                    The hackathon certificate design blends futuristic tech motifs with sleek minimalism—think glitch-art
                    accents, embedded QR verification, and a color palette that pops like a terminal on a dark IDE.
                  </p>
                </div>
              </div>

              <div id="poster_8" className="post">
                <div className="detail_box_post">
                  <h5 className="poster_title">Certificate</h5>
                  <p className="poster_detail">
                    The hackathon certificate design blends futuristic tech motifs with sleek minimalism—think glitch-art
                    accents, embedded QR verification, and a color palette that pops like a terminal on a dark IDE.
                  </p>
                </div>
              </div>

              <div id="poster_9" className="post">
                <div className="detail_box_post">
                  <h5 className="poster_title">Certificate</h5>
                  <p className="poster_detail">
                    The hackathon certificate design blends futuristic tech motifs with sleek minimalism—think glitch-art
                    accents, embedded QR verification, and a color palette that pops like a terminal on a dark IDE.
                  </p>
                </div>
              </div>

              <div id="poster_10" className="post">
                <div className="detail_box_post">
                  <h5 className="poster_title">Certificate</h5>
                  <p className="poster_detail">
                    The hackathon certificate design blends futuristic tech motifs with sleek minimalism—think glitch-art
                    accents, embedded QR verification, and a color palette that pops like a terminal on a dark IDE.
                  </p>
                </div>
              </div>

              <div id="poster_11" className="post">
                <div className="detail_box_post">
                  <h5 className="poster_title">Certificate</h5>
                  <p className="poster_detail">
                    The hackathon certificate design blends futuristic tech motifs with sleek minimalism—think glitch-art
                    accents, embedded QR verification, and a color palette that pops like a terminal on a dark IDE.
                  </p>
                </div>
              </div>

              <div id="poster_12" className="post">
                <div className="detail_box_post">
                  <h5 className="poster_title">Certificate</h5>
                  <p className="poster_detail">
                    The hackathon certificate design blends futuristic tech motifs with sleek minimalism—think glitch-art
                    accents, embedded QR verification, and a color palette that pops like a terminal on a dark IDE.
                  </p>
                </div>
              </div>

              <div id="poster_13" className="post">
                <div className="detail_box_post">
                  <h5 className="poster_title">Certificate</h5>
                  <p className="poster_detail">
                    The hackathon certificate design blends futuristic tech motifs with sleek minimalism—think glitch-art
                    accents, embedded QR verification, and a color palette that pops like a terminal on a dark IDE.
                  </p>
                </div>
              </div>

              <div id="poster_14" className="post">
                <div id="pos_14" className="detail_box_post">
                  <h5 className="poster_title">Certificate</h5>
                  <p className="poster_detail">
                    The hackathon certificate design blends futuristic tech motifs with sleek minimalism—think glitch-art
                    accents, embedded QR verification, and a color palette that pops like a terminal on a dark IDE.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div id="arrow_left">.</div>
          <div id="arrow_right">.</div>
        </div>
      </div>
    </div>
  );
}
