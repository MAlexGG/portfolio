import styles from './TalkCard.module.css'
import ico_talks from '../../../public/img/icons/talks.svg'

function TalkCard({ talkData, buttonText }) {
  return (
    <div className={styles.ctTalkCard}>
      <h4 className={styles.txtTitle}>{talkData.name.toUpperCase()}</h4>
      <p className={styles.txtTag}>{talkData.tag}</p>
      <p className={styles.txtParagraph}>{talkData.event}</p>
      <a className={styles.btLink} href={talkData.link} rel="noreferrer" target="_blank">
        <p>{buttonText}</p>
        <img src={ico_talks} alt="ícono de linkedIn" className={styles.imgLinkedin}/>
      </a>
      <p className={styles.txtCollaborators}>{talkData.collaborators}</p>
      <p className={`${styles.txtParagraph} ${styles.txtPosition}`}>{talkData.date}</p>
    </div>
  )
}

export default TalkCard