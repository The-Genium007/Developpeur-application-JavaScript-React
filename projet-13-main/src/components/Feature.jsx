import '../styles/components/Feature.scss'

export default function Feature({ iconSrc, title, children }) {
  return (
    <div className="feature-item">
      <img src={iconSrc} alt="Chat Icon" className="feature-icon" />
      <h3 className="feature-item-title">{title}</h3>
      <p>{children}</p>
    </div>
  )
}
