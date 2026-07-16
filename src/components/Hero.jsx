<section className="hero">

  <motion.div
    initial={{ opacity: 0, y: 50 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 1 }}
  >

    <h3>👋 Hello, I'm</h3>

    <h1>
      <span>Akshaya G</span>
    </h1>
     <p style={{marginTop:"20px",fontSize:"20px",color:"#22d3ee"}}>
Open to Software Engineer • Java Developer • AI/ML Roles
</p>
    <h2>
      <Typewriter
        words={[
          "AI Developer",
          "Software Engineer",
          "Java Developer",
          "Data Analytics Enthusiast",
        ]}
        loop={0}
        cursor
      />
    </h2>

    <p>
      Passionate Information Technology student building AI-powered applications,
      web solutions, and data-driven projects. I enjoy turning ideas into
      real-world software.
    </p>

    <div style={{marginTop:"30px"}}>
      <a href="#projects" className="btn">View Projects</a>
      <a
        href="#contact"
        className="btn"
        style={{marginLeft:"15px"}}
      >
        Contact Me
      </a>
    </div>

  </motion.div>
  <section>

<div className="grid">

<div className="card">
<h1>6+</h1>
<p>Projects</p>
</div>

<div className="card">
<h1>4+</h1>
<p>Certifications</p>
</div>

<div className="card">
<h1>8.5</h1>
<p>CGPA</p>
</div>

<div className="card">
<h1>2027</h1>
<p>Graduation</p>
</div>

</div>

</section>

</section>
