import heroImg from "./assets/hero.svg";

const Hero = () => {
  return (
    <section className="hero">
      <div className="hero-center">
        <div className="hero-title">
          <h1>Contentful CMS</h1>
          <p>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Minima
            culpa totam magni non ad, quo eveniet voluptatibus ea odit quisquam
            sapiente dolor corporis doloribus autem, voluptates dicta eaque nam
            ipsa?
          </p>
        </div>
        <div className="image-container">
          <img src={heroImg} alt="woman and browser" />
        </div>
      </div>
    </section>
  );
};

export default Hero;
