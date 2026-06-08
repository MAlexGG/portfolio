import styles from './Tools.module.css'
import Navbar from '../../components/navbar/Navbar'
import Divisor from '../../components/divisor/Divisor'
import { useLanguage } from '../../context/LanguageContext'
import { translations } from '../../translations'
import { useNavigate } from 'react-router-dom'

function Tools() {

  const { language } = useLanguage();
  const t = translations[language].tools;
  const navigate = useNavigate();

  const goTalks = () => {
    navigate("/outreach-community")
  }

  return (
    <div className={styles.ctTools}>
      <Divisor position="up"/>
      <Navbar/> 
      <main className={styles.ctContent}>
        <p className={styles.txtTitle}>{t.title}</p>
        <p className={styles.txtParagraph}>{t.paragraph_one}</p> 
        <p className={styles.txtParagraph}>{t.paragraph_two}</p>
        <p className={styles.txtParagraph}>{t.paragraph_three}</p>
        <p className={styles.txtParagraph}>{t.paragraph_four_start}  
          <button className={styles.btTalks} onClick={goTalks}>
            <strong>{t.button_talks}</strong>
          </button>
          {t.paragraph_four_end}
        </p>
    </main>
      <Divisor position="down"/>
    </div>
  )
}

export default Tools