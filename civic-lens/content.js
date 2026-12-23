// All explainer content lives here so it can be reviewed without reading app code.
// Official text checked against archives.gov, and case holdings against the Court's published opinions, on December 23, 2026.
const LOC = (v, p) => { const id = 'usrep' + v + p; return `https://tile.loc.gov/storage-services/service/ll/usrep/usrep${v}/${id}/${id}.pdf`; };
const SC = f => 'https://www.supremecourt.gov/opinions/' + f;

const AMENDMENTS = [
{
  id: '1', name: 'First Amendment', topic: 'Speech, religion, and protest', icon: 'megaphone', year: 1791,
  plain: 'The government generally can’t punish you for your opinions, your faith, or protesting peacefully.',
  protects: ['Saying what you think, even when it’s unpopular', 'Practicing any religion, or none', 'News reporting without government censorship', 'Gathering and protesting peacefully', 'Asking the government to fix a problem'],
  limits: ['It limits the government. It doesn’t limit private companies, such as most employers or social media sites.', 'It doesn’t protect true threats, or speech meant to cause immediate violence and likely to do so.', 'It doesn’t block lawsuits over false statements that damage someone’s reputation.', 'The government can set fair rules on time and place, such as permits for large marches.'],
  cases: [
    { side: 'right', icon: 'student', name: 'Tinker v. Des Moines', year: 1969, text: 'Students wore black armbands to school to protest the Vietnam War and were suspended. The Court sided with the students. Schools can’t silence student opinions just because they’re uncomfortable. They need to show that the speech would seriously disrupt school.', url: LOC('393', '503') },
    { side: 'limit', icon: 'flag-banner', name: 'Morse v. Frederick', year: 2007, text: 'A student held up a banner reading “BONG HiTS 4 JESUS” across the street from his school during a school-supervised event. The Court sided with the principal. Schools can restrict student speech that can reasonably be seen as encouraging illegal drug use.', url: LOC('551', '393') }
  ],
  quiz: { q: 'A private social media company deletes someone’s post. The First Amendment generally forbids that.', a: false, why: 'The First Amendment limits the government. A private company generally sets its own rules, although other laws can still apply to it.' },
  text: 'Congress shall make no law respecting an establishment of religion, or prohibiting the free exercise thereof; or abridging the freedom of speech, or of the press; or the right of the people peaceably to assemble, and to petition the Government for a redress of grievances.'
},
{
  id: '2', name: 'Second Amendment', topic: 'Guns', icon: 'shield', year: 1791,
  plain: 'People have a right to keep and carry guns for lawful purposes such as self-defense. The government can still set some limits.',
  protects: ['Keeping a handgun at home for self-defense', 'Carrying a handgun in public for self-defense', 'An individual right, not only one for people in a militia', 'Protection from state and local governments as well as the federal government'],
  limits: ['The Court has said the right isn’t unlimited.', 'The Court has pointed to bans on guns in sensitive places, such as schools and government buildings, as an accepted kind of limit.', 'Someone a court finds to be a credible threat to another person’s safety can be temporarily disarmed.', 'Gun laws still differ a lot from state to state.'],
  recent: [
    { text: 'June 18, 2026: In United States v. Hemani, the Court ruled that the federal ban on gun possession by unlawful drug users couldn’t be applied to the man in that case.', url: SC('25pdf/24-1234_g2bh.pdf') },
    { text: 'June 25, 2026: In Wolford v. Lopez, the Court struck down a Hawaii rule that kept licensed carriers from bringing handguns onto private property open to the public unless the owner had clearly allowed it.', url: SC('25pdf/24-1046_nmio.pdf') }
  ],
  cases: [
    { side: 'right', icon: 'house-line', name: 'District of Columbia v. Heller', year: 2008, text: 'Washington, D.C., banned handguns in the home. The Court struck down the ban and said the amendment protects an individual’s right to have a gun for lawful purposes such as self-defense at home.', url: LOC('554', '570') },
    { side: 'limit', icon: 'gavel', name: 'United States v. Rahimi', year: 2024, text: 'A man under a domestic violence restraining order was charged with having guns. The Court upheld the law. When a court finds that someone is a credible threat to another person’s physical safety, that person can be temporarily disarmed.', url: SC('23pdf/22-915_8o6b.pdf') }
  ],
  quiz: { q: 'The Supreme Court has said there can be no limits on the right to have a gun.', a: false, why: 'In Heller, the Court said the right isn’t unlimited. Which limits are allowed is still being argued in court.' },
  text: 'A well regulated Militia, being necessary to the security of a free State, the right of the people to keep and bear Arms, shall not be infringed.'
},
{
  id: '4', name: 'Fourth Amendment', topic: 'Privacy and police searches', icon: 'magnifying-glass', year: 1791,
  plain: 'The government can’t search you or take your things without a good legal reason, and it often needs a warrant from a judge.',
  protects: ['Your body, home, papers, and belongings', 'The data on your phone', 'A rule that warrants need “probable cause,” meaning solid reasons and not a hunch', 'A rule that a warrant must say what will be searched and what will be taken'],
  limits: ['It bans unreasonable searches, not all searches.', 'Police generally don’t need a warrant if a person freely agrees to a search.', 'Emergencies can allow a search without a warrant.', 'It limits the government. It doesn’t cover a search by a private person acting alone.'],
  cases: [
    { side: 'right', icon: 'device-mobile', name: 'Riley v. California', year: 2014, text: 'Police searched the phone of a man they had arrested without getting a warrant. The Court said that police generally need a warrant to look through a phone’s data, even after an arrest. Emergencies can be an exception.', url: LOC('573', '373') },
    { side: 'limit', icon: 'hand-palm', name: 'Terry v. Ohio', year: 1968, text: 'An officer who suspected that men were planning a robbery stopped them and patted down their outer clothing. The Court allowed it. An officer who reasonably believes that someone is armed and dangerous can do a limited pat-down for weapons, without a warrant or probable cause to arrest.', url: LOC('392', '001') }
  ],
  quiz: { q: 'After arresting someone, police generally need a warrant to look through that person’s phone.', a: true, why: 'That’s the rule from Riley v. California. There are exceptions, such as some emergencies.' },
  text: 'The right of the people to be secure in their persons, houses, papers, and effects, against unreasonable searches and seizures, shall not be violated, and no Warrants shall issue, but upon probable cause, supported by Oath or affirmation, and particularly describing the place to be searched, and the persons or things to be seized.'
},
{
  id: '5', name: 'Fifth Amendment', topic: 'Staying silent and fair process', icon: 'chat-circle-dots', year: 1791,
  plain: 'You can’t be forced to testify against yourself in a criminal case, and the government has to follow fair steps before it takes your life, freedom, or property.',
  protects: ['Not having to be a witness against yourself', 'Not being tried twice by the same government for the same crime', 'Fair legal steps, called “due process”', 'Fair payment if the government takes private property for public use', 'A grand jury’s approval before a trial for a serious federal crime'],
  limits: ['Miranda warnings are tied to questioning in custody. They aren’t required every time police talk to someone.', 'Staying quiet isn’t the same as clearly claiming the right to remain silent.', 'State and federal governments can sometimes each bring charges over the same act.', 'The grand jury rule doesn’t apply to state courts.'],
  cases: [
    { side: 'right', icon: 'chat-circle-dots', name: 'Miranda v. Arizona', year: 1966, text: 'A man confessed during police questioning without being told his rights. The Court said that police must give warnings before they question someone in custody. The warnings cover the right to remain silent and the right to a lawyer.', url: LOC('384', '436') },
    { side: 'limit', icon: 'speaker-slash', name: 'Berghuis v. Thompkins', year: 2010, text: 'A suspect who had been read his rights stayed mostly silent for almost three hours, and then answered a question. The Court let his answer be used. It said that a person has to clearly claim the right to remain silent.', url: LOC('560', '370') }
  ],
  quiz: { q: 'Police must read Miranda warnings every time they talk to someone.', a: false, why: 'The warnings apply when police question someone who is in custody. A casual conversation is different.' },
  text: 'No person shall be held to answer for a capital, or otherwise infamous crime, unless on a presentment or indictment of a Grand Jury, except in cases arising in the land or naval forces, or in the Militia, when in actual service in time of War or public danger; nor shall any person be subject for the same offence to be twice put in jeopardy of life or limb; nor shall be compelled in any criminal case to be a witness against himself, nor be deprived of life, liberty, or property, without due process of law; nor shall private property be taken for public use, without just compensation.'
},
{
  id: '8', name: 'Eighth Amendment', topic: 'Bail, fines, and punishment', icon: 'scales', year: 1791,
  plain: 'The government can’t set excessive bail or fines, or use cruel and unusual punishments.',
  protects: ['Bail that isn’t excessive', 'Fines that aren’t excessive', 'No cruel and unusual punishment for a crime', 'Basic care for people in prison, including for serious medical needs'],
  limits: ['It doesn’t promise bail in every case.', 'It doesn’t ban the death penalty outright.', 'The cruel and unusual punishment rule is about punishment for crimes. It doesn’t cover every kind of harsh treatment.'],
  cases: [
    { side: 'right', icon: 'prohibit', name: 'Roper v. Simmons', year: 2005, text: 'A man was sentenced to death for a murder he committed at 17. The Court said that the Constitution forbids the death penalty for anyone who was under 18 at the time of the crime.', url: LOC('543', '551') },
    { side: 'limit', icon: 'tent', name: 'City of Grants Pass v. Johnson', year: 2024, text: 'An Oregon city fined people for camping on public property, including people with nowhere else to sleep. The Court said that enforcing general camping laws like these isn’t cruel and unusual punishment.', url: SC('23pdf/23-175_19m2.pdf') }
  ],
  quiz: { q: 'The Eighth Amendment bans the death penalty in every case.', a: false, why: 'The Court has ruled it out in some cases, such as for crimes committed before age 18, but hasn’t banned it outright.' },
  text: 'Excessive bail shall not be required, nor excessive fines imposed, nor cruel and unusual punishments inflicted.'
},
{
  id: '14', name: 'Fourteenth Amendment', topic: 'Citizenship and equal treatment', icon: 'users-three', year: 1868,
  plain: 'Almost everyone born in the United States is a citizen, and states have to treat people fairly and equally under the law.',
  protects: ['Citizenship for nearly everyone born in the United States, and for people who are naturalized', 'Equal protection of the laws', 'Fair legal steps before a state takes life, freedom, or property', 'Most of the Bill of Rights against state and local governments'],
  limits: ['It limits governments. It doesn’t directly ban discrimination by private people or companies, although other laws often do.', 'Equal protection doesn’t mean that every law must treat everyone exactly the same.', 'It generally doesn’t require a state to protect people from harm by other private people.'],
  recent: [
    { text: 'June 30, 2026: In Trump v. Barbara, the Court ruled that children born in the United States are citizens at birth even if their parents are here unlawfully or temporarily.', url: SC('25pdf/25-365_4hdj.pdf') }
  ],
  cases: [
    { side: 'right', icon: 'chalkboard-teacher', name: 'Brown v. Board of Education', year: 1954, text: 'Black children were kept out of public schools attended by white children. The Court ruled unanimously that separating public school students by race violates equal protection.', url: 'https://www.loc.gov/item/usrep347483/' },
    { side: 'limit', icon: 'shield-warning', name: 'DeShaney v. Winnebago County', year: 1989, text: 'A county agency received reports that a father was abusing his young son but didn’t remove the boy, who was later severely injured. The Court said that failing to protect someone from private violence generally doesn’t violate due process. The rule is different for people in state custody, such as prisoners.', url: LOC('489', '189') }
  ],
  quiz: { q: 'Most of the Bill of Rights applies to state governments because of the Fourteenth Amendment.', a: true, why: 'The Bill of Rights first limited only the federal government. The Court has used the Fourteenth Amendment to apply most of it to the states.' },
  text: 'All persons born or naturalized in the United States, and subject to the jurisdiction thereof, are citizens of the United States and of the State wherein they reside. No State shall make or enforce any law which shall abridge the privileges or immunities of citizens of the United States; nor shall any State deprive any person of life, liberty, or property, without due process of law; nor deny to any person within its jurisdiction the equal protection of the laws.',
  textNote: 'This is Section 1. The amendment has five sections.'
}
];
