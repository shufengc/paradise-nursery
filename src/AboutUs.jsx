import './AboutUs.css';

// Company blurb shown on the landing page.
function AboutUs() {
  return (
    <section className="about-us">
      <h2 className="about-us-heading">About Paradise Nursery</h2>

      <p className="about-us-text">
        Paradise Nursery is a family run plant shop. We have grown houseplants
        for city flats and small offices since 2008, and we ship every order in
        recycled packaging the week it is placed.
      </p>

      <p className="about-us-text">
        Every plant leaves our greenhouse with a care card that tells you how
        much light and water it wants. We grow what we sell, so the plant you
        unbox is the plant we raised.
      </p>

      <p className="about-us-text">
        Our range is grouped by what a plant does for a room. Some clean the
        air, some carry a scent, and some ask almost nothing of you. Pick the
        group that matches your window and your schedule.
      </p>
    </section>
  );
}

export default AboutUs;
