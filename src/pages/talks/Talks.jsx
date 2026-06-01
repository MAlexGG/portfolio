import styles from './Talks.module.css'
import Divisor from '../../components/divisor/Divisor'
import Navbar from '../../components/navbar/Navbar'
import TalkCard from '../../components/talkCard/TalkCard'
import { useLanguage } from '../../context/LanguageContext'
import { translations } from '../../translations'

function Talks() {

  const { language } = useLanguage();
  const t = translations[language].talks;

  return (
    <div className={styles.ctTalks}>
        <Divisor position="up"/>
        <Navbar/>
        <main className={styles.ctContent}>
            <h3 className={styles.txtTitle}>{t.title}</h3>
            <div className={styles.ctTalkCards}>
                {
                  t.list.map((item, index) =>(
                    <TalkCard talkData={item} key={index} buttonText={t.button}/>
                  )).reverse()
                }
            </div>
        </main>
        <Divisor position="down"/>
    </div>
  )
}

export default Talks