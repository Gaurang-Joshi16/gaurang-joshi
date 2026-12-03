import Tilt from './Tilt';

export default function ProfileCard() {
  return <Tilt className="identity-pass">
    <img src="/studio/suit-profile.jpg" alt="Gaurang Joshi in a black suit" loading="lazy"/>
    <div><span className="card-label">Pune, India</span><h3>Gaurang Joshi</h3><p>Forward Deployed Engineer</p><span className="pass-stripes" aria-hidden="true"/></div>
  </Tilt>;
}
