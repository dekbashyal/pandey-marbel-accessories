// import SectionHeading from './SectionHeading'
// import { team } from '../data/content'
// import './Team.css'

// const getInitials = (name) =>
//   name.replace(/[[\]]/g, '').split(' ').map((w) => w[0]).slice(0, 2).join('')

// function Team() {
//   return (
//     <section id="team" className="section team">
//       <div className="container">
//         <SectionHeading
//           eyebrow="Our people"
//           title="Meet the team"
//           subtitle="The people who will help you choose the right fit for your home."
//         />
//         <div className="team__grid">
//           {team.map((person, i) => (
//             <article key={`${person.name}-${i}`} className="team__card">
//               {person.photo ? (
//                 <img src={person.photo} alt={person.name} loading="lazy" className="team__img" />
//               ) : (
//                 <div className="team__fallback" aria-hidden="true">
//                   {getInitials(person.name)}
//                 </div>
//               )}
//               <div className="team__overlay" />
//               <div className="team__body">
//                 <h3>{person.name}</h3>
//                 <span className="team__role">{person.role}</span>
//               </div>
//             </article>
//           ))}
//         </div>
//       </div>
//     </section>
//   )
// }

// export default Team