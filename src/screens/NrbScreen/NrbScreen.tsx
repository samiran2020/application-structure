/* eslint-disable react-hooks/rules-of-hooks */
/* eslint-disable react/self-closing-comp */
/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable react-native/no-inline-styles */
import {
  Image,
  RefreshControl,
  SafeAreaView,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
} from 'react-native';
import React from 'react';
import {createMaterialTopTabNavigator} from '@react-navigation/material-top-tabs';

import {Colors} from '../../utils/colors';
import LinearGradient from 'react-native-linear-gradient';
import {FontsPrimery, FontsSecondary} from '../../constants';
import {Size} from '../../utils/fontSize';

const Tab = createMaterialTopTabNavigator();

//  function History () {
//   const [refreshing, setRefreshing] = React.useState(false);
//   const navigation = useNavigation();

//   const onRefresh = React.useCallback(() => {
//     setRefreshing(true);
//     setTimeout(() => {
//       setRefreshing(false);
//     }, 2000);
//   }, []);
//   return (
//       <View style={{ backgroundColor:'red'}}>
//           <Text style={[styles.headingText, { marginBottom:8, color:Colors.white}]}>History</Text>
//       </View>
//   );
// }

//  function Aims() {
//   const [refreshing, setRefreshing] = React.useState(false);
//   const navigation = useNavigation();

//   const onRefresh = React.useCallback(() => {
//     setRefreshing(true);
//     setTimeout(() => {
//       setRefreshing(false);
//     }, 2000);
//   }, []);
//   return (
//     <ScrollView contentContainerStyle={{ flexGrow: 1 }}  refreshControl={
//       <RefreshControl refreshing={refreshing} onRefresh={onRefresh} style={{ backgroundColor:'#fff'}} />
//       }
//     >
//       <View style={{ backgroundColor:'transparent'}}>
//           <Text>tab2</Text>
//       </View>
//     </ScrollView>
//   );
// }
// function Museum() {
//   const [refreshing, setRefreshing] = React.useState(false);
//   const navigation = useNavigation();

//   const onRefresh = React.useCallback(() => {
//     setRefreshing(true);
//     setTimeout(() => {
//       setRefreshing(false);
//     }, 2000);
//   }, []);
//   return (
//     <ScrollView contentContainerStyle={{ flexGrow: 1 }}  refreshControl={
//       <RefreshControl refreshing={refreshing} onRefresh={onRefresh} style={{ backgroundColor:'#fff'}} />
//       }
//     >
//       <View style={{ backgroundColor:'transparent',flex:1}}>
//           <Text>tab2</Text>
//       </View>
//     </ScrollView>
//   );
// }

// const History = () => {
//   const {height} = useWindowDimensions();
//   const [refreshing, setRefreshing] = React.useState(false);
//   const onRefresh = React.useCallback(() => {
//     setRefreshing(true);
//     setTimeout(() => {
//       setRefreshing(false);
//     }, 2000);
//   }, []);
//   return (
//     <LinearGradient colors={['rgb(33, 31, 31)', 'rgb(88, 72,43)']}>
//       <ScrollView
//         contentContainerStyle={{flexGrow: 1}}
//         refreshControl={
//           <RefreshControl
//             refreshing={refreshing}
//             onRefresh={onRefresh}
//             style={{backgroundColor: 'transparent'}}
//           />
//         }>
//         <View style={{padding: 20}}>
//           <View style={styles.abouImageBox}>
//             <Image
//               source={require('../../assets/images/history.png')}
//               style={styles.aboutImage}
//             />
//           </View>
//           <Text style={[styles.headingText, {marginBottom: 8, marginTop: 15}]}>
//             Histor
//           </Text>
//           <Text style={styles.paragraph}>
//             NETAJI BHAWAN in Kolkata, the ancestral house of Subhas Chandra
//             Bose—38/2 Lala Lajpat Rai Sarani, formerly 38/2 Elgin Road—is a
//             place of national pilgrimage for Indians of all regions, faiths and
//             classes. On 23 January 1947, Sarat Chandra Bose, eminent freedom
//             fighter and Netaji’s older brother, dedicated this historic house to
//             the nation. The Netaji Museum, established here in 1961 by Netaji
//             Research Bureau under the leadership of Netaji’s nephew, Dr Sisir
//             Kumar Bose, is a full-fledged and state-of-the-art biographical
//             museum organised on the basis of a vast amount of photographic,
//             documentary and video materials on Netaji collected by NRB from
//             across the world. A storehouse of inspiration and enlightenment, it
//             attracts hundreds of thousands of visitors every year from
//             throughout India and abroad.
//           </Text>
//           <Text style={[styles.paragraph, {marginTop: 10}]}>
//             The external appearance of Netaji Bhawan, with its traditional
//             pillars and porticos, is that of a typical early 20
//           </Text>
//           <Text style={[styles.paragraph, {marginTop: 10}]}>
//             As visitors continue along the driveway, the iconic German-made
//             ‘Wanderer’ car in which Sisir Kumar Bose drove his uncle to Gomoh
//             (then in Bihar, now in Jharkhand) on the first leg of Netaji’s Great
//             Escape from India in January 1941, is showcased in a custom-built
//             enclosure. This car, manufactured in 1937, is the most famous
//             motor-vehicle of India, and was meticulously restored to its
//             original condition on the occasion of the Great Escape’s 75
//           </Text>
//           <Text style={[styles.paragraph, {marginTop: 10}]}>
//             Opposite the car, on the ground-floor verandah, a big-screen
//             television plays dramatic footage of key moments of Netaji’s life—as
//             Congress President, as the Indian National Army’s Supreme
//             Commander—and presents significant episodes in Netaji Research
//             Bureau’s 65-year history as an institution.
//           </Text>

//           <Text style={[styles.paragraph, {marginTop: 10}]}>
//             In the second, main portico of Netaji Bhawan’s driveway, stands a
//             replica in red stone of the INA Martyrs’ Monument, built on
//             Singapore’s sea-face in August 1945 and dynamited by British forces
//             in September 1945 on their re-occupation of Singapore. The Monument
//             is inscribed with the INA motto:Ittefaq (Unity),Itmad (Faith), and
//             Kurbani (Sacrifice).
//           </Text>

//           <Text style={[styles.paragraph, {marginTop: 10}]}>
//             From there, visitors turn right and climb up the house’s original,
//             wooden staircase to the first floor. There they turn left and walk
//             along the long verandah to Netaji’s bedroom , where he lived from
//             October 1937 and from where the Great Escape commenced in January
//             1941. The room is preserved exactly as it was when he left in
//             January 1941. Janaki Nath Bose’s four-poster bed stands alongside
//             the simple cot Netaji used, and the clothes and shoes he left behind
//             are on view, along with his suitcases, his Ayurvedic medicines, and
//             his personal copy of the Bhagavad Gita. The Seikosha (predecessor of
//             Seiko) clock ticks away on the wall.
//           </Text>

//           <Text style={[styles.paragraph, {marginTop: 10}]}>
//             The next room, the Sarat Bose Room , contains a treasure-trove of
//             furniture and various personal effects of Sarat Chandra Bose,
//             Netaji’s lifelong confidant and greatest political supporter.
//             Photographs of Sarat Chandra Bose’s illustrious public life adorn
//             the walls.
//           </Text>
//           <Text style={[styles.paragraph, {marginTop: 10}]}>
//             Exiting the Sarat Bose Room, visitors turn left and walk along the
//             long rear verandah of the first floor and then turn left into a room
//             which was Netaji’s office as President of the Indian National
//             Congress in 1938-1939 . The walls of this room are painted in the
//             national tricolour, as it was back then. The room is preserved
//             exactly as it was at that time. Visitors can see his working desk
//             with its revolving chair. The glass-cased almirahs in the room are
//             packed with books and journals from the late 1930s, as well as with
//             gifts and mementos he received from visitors as Congress President.
//             A charkha (spinning wheel) stands on one side of his desk, as it did
//             then. The sofas on which visitors sat are also displayed.
//           </Text>
//           <Text style={[styles.paragraph, {marginTop: 10}]}>
//             The long front verandah of Netaji Bhawan’s first floor is marked
//             with foot-prints showing the route of Netaji’s escape in January
//             1941. The foot-prints start just outside the bedroom door and run
//             down the entire length of the corridor, tracing the path Netaji took
//             on tiptoe at 1.30am on January 17, 1941 to the rear of the house.
//             The house’s rear staircase, down which he came to where Sisir had
//             parked the Wanderer car at the rear end of the driveway, is viewed
//             by visitors from the driveway.
//           </Text>
//           <Text style={[styles.paragraph, {marginTop: 10}]}>
//             At the mid-point of the first-floor verandah is the distinctive
//             terrace which juts out over the driveway, above the main portico. A
//             famous 1937 seated photograph of the Bose brothers, Sarat and
//             Subhas, was taken on this terrace, and there are other photographs
//             of Netaji on the terrace. Standing on the terrace, visitors have a
//             fine view in both directions of Netaji Bhawan.
//           </Text>
//           <Text style={[styles.paragraph, {marginTop: 10}]}>
//             The sprawling second (top) floor of Netaji Bhawan is a
//             treasure-trove of photographs, documents and personal effects that
//             bring Netaji’s struggle for India’s freedom to vivid life. Sisir
//             Bose modelled this life-museum on European examples, especially the
//             display of Napoleon’s era and rule in the Versailles Palace near
//             Paris.
//           </Text>
//           <Text style={[styles.paragraph, {marginTop: 10}]}>
//             The exhibition of Netaji’s life is arranged systematically, in
//             chronological order. The museum is spread across three rooms: the
//             Central Gallery, the Europe Room, and the Asia Room. Special
//             lighting and gallery techniques augment the display. There are three
//             interactive kiosks—two placed in the Central Gallery and one in the
//             Asia Room—which visitors can use to learn about Netaji, and about
//             the history and activities of Netaji Research Bureau. These are
//             especially popular with children.
//           </Text>
//           <Text style={[styles.paragraph, {marginTop: 10}]}>
//             The Central Gallery shows Netaji’s life from his birth until the
//             Great Escape of January 1941. Its starting point is the page from
//             Janaki Nath Bose’s diary of January 23, 1897, which records the
//             birth of Subhas Chandra at around noon. Through pictures and
//             documents, we successively see Subhas as an adolescent with a
//             slightly mystical air, as a student at Cambridge, as a dedicated
//             Swarajist after his return to India, as a political prisoner in
//             Mandalay, Burma, and as GOC of the Volunteer Corps at the Congress’s
//             Calcutta conference in 1928. The military uniform he wore as GOC,
//             complete with cap and boots, is exhibited in a standing glass-case.
//             His original passports, and objects he brought back from his Burmese
//             captivity—a marble Buddha statuette, a carved teak chair—are among
//             the many exhibits.
//           </Text>
//           <Text style={[styles.paragraph, {marginTop: 10}]}>
//             The next panel depicts Subhas Bose’s time in Europe from 1933 to
//             1936. During these years outside India, he acted as the ambassador
//             of the Indian freedom movement in Europe. The display shows him
//             visiting European capitals, meeting important personalities, and
//             setting up Indian and friendship associations. Newspaper reports on
//             the youthful leader from India make for interesting reading. The
//             long Indian-style coat, bulky overcoat and caps in which he is seen
//             in numerous photographs in Europe, in 1933-36 and again in end-1937,
//             are exhibited.
//           </Text>
//           <Text style={[styles.paragraph, {marginTop: 10}]}>
//             Back in India, we see Subhas Chandra Bose as Congress President or
//             Rashtrapati at Haripura (Gujarat) in February 1938, and inaugurating
//             the National Planning Committee later that year. His medallion-style
//             presidential tie is among the articles on display. Then comes his
//             rift with Gandhiji in 1939. We read tense passages from the
//             correspondence between the two leaders, while Rabindra Nath Tagore
//             coronates Subhas Chandra as ‘Deshnayak’.
//           </Text>
//           <Text style={[styles.paragraph, {marginTop: 10}]}>
//             The Central Gallery culminates with the Great Escape. The silk dhoti
//             and chadar which Netaji wore while taking his last meal at 38/2
//             Elgin Road at about 9pm on January 16, 1941 are on display, along
//             with the marble plate and bowl from which he ate that meal.
//           </Text>
//           <Text style={[styles.paragraph, {marginTop: 10}]}>
//             At the far end of the Central Gallery, a large-screen television
//             enthralls visitors with footage of Netaji delivering his historic
//             presidential speech at Haripura in 1938, and of him speaking in the
//             aftermath of his resignation from his second, elected term as
//             Congress President in 1939. There is also footage of an interview
//             with Dr Sisir Kumar Bose in which he explains how the Great Escape
//             was planned and executed.
//           </Text>
//           <Text style={[styles.paragraph, {marginTop: 10}]}>
//             From the Central Gallery, the visitor steps through a doorway into
//             the Europe Room , which covers Netaji in Europe from April 1941 to
//             February 1943. The remarkable photograph of Subhas Chandra Bose as
//             Orlando Mazzotta—the Italian pseudo-identity he used to travel to
//             Berlin from Kabul via Samarkand and Moscow—greets the visitor.
//             Directly below it, a glass case has copies of two orders by the
//             highest levels of the British government authorizing his
//             assassination. That these orders had been made in the first half of
//             1941 was unknown until 2005, when the documents were acquired from
//             British archives by Netaji Research Bureau. There is also a letter
//             he wrote to a friend in Vienna after his arrival in Berlin, in which
//             he asks her to address her reply to ‘O. Mazzotta’.
//           </Text>
//           <Text style={[styles.paragraph, {marginTop: 10}]}>
//             The Europe Room has photographs of Netaji with the officers and
//             soldiers of the Indian Legion formed in wartime Germany, of Netaji
//             in the garden of his residence on Berlin’s Sophienstrasse, and of
//             Netaji meeting Hitler—their only meeting, at Berlin’s Reich
//             Chancellery on May 29, 1942. The Indian-style coat and other clothes
//             worn by Netaji during his stay in wartime Germany are showcased, as
//             is an ornate cigar-case he received as a gift
//           </Text>
//           <Text style={[styles.paragraph, {marginTop: 10}]}>
//             The Europe Room concludes with thrilling photographs of Netaji on
//             the German U-boat in which he travelled from Europe towards Asia
//             between February and April 1943. There are photographs of him alone
//             on the U-boat’s roof, and photographs of him with the commander of
//             the submarine, Werner Musenberg, and with Abid Hasan, his sole
//             Indian companion on the epic voyage. The late April 1943 photograph
//             of Netaji being transferred in a rubber dinghy in the choppy waters
//             of the Indian Ocean from the U-boat to a waiting Japanese submarine
//             off Madagascar—for the final part of the journey by submarine which
//             ended in Sumatra in mid-May—is also there. Finally, the Europe Room
//             displays a facsimile (with English translation) of the handwritten
//             Bengali letter from Netaji to Sarat Chandra Bose, dated 8 February
//             1943, in which he informed his brother about his wife and infant
//             daughter.
//           </Text>
//           <Text style={[styles.paragraph, {marginTop: 10}]}>
//             The museum’s Asia Room brings to life the final war of India’s
//             independence in all its drama and heroism. The display begins with
//             Netaji’s arrival in East Asia in May 1943, and his visit to Tokyo
//             during which he secured Japan’s cooperation in the struggle for
//             India’s freedom. He then arrives in Singapore at the beginning of
//             July 1943, and takes over the leadership of the Indian National Army
//             and the Azad Hind Movement. There is a photograph of him with the
//             crew of the Japanese submarine which brought him to East Asia, and a
//             facsimile of the front-page headline in Japanese newspapers
//             announcing his arrival in East Asia.
//           </Text>
//           <Text style={[styles.paragraph, {marginTop: 10}]}>
//             Next, there are photographs of him taking the salute at the historic
//             INA parade on Singapore’s Padang (sea-side maidan) in early July of
//             1943. Then come the images of Netaji inspecting the Rani of Jhansi
//             Regiment, the all-female combat force formed at his personal
//             initiative, and of him reading the proclamation of the Provisional
//             Government of Free India (Arzi Hukumat-e Azad Hind ) on October 21,
//             1943. Following on, there are photographs of his visit to Tokyo in
//             early November of 1943, during which he addressed the Greater East
//             Asia Conference and had an audience with Japan’s Emperor. Netaji’s
//             visit to the Andaman Islands, which had come under Azad Hind
//             administration, at the end of December 1943 is depicted, including
//             his inspection of the notorious Cellular Jail where he paid homage
//             to the countless freedom fighters who had suffered or died there in
//             brutal incarceration.
//           </Text>
//           <Text style={[styles.paragraph, {marginTop: 10}]}>
//             The boots, cap and belt Netaji wore as the INA’s Supreme Commander
//             are on display in the Asia Room. So is the desk and chair he used in
//             his Singapore residence in the second half of 1943.
//           </Text>
//           <Text style={[styles.paragraph, {marginTop: 10}]}>
//             A long glass-case placed in the centre of the Asia Room contains the
//             magnificent samurai sword Netaji was given as a gift in Tokyo in
//             November 1943. This sword was brought to India in 1967 by General
//             Fujiwara Iwaichi, who as a mid-ranking military officer during World
//             War II was a great supporter of the INA, and handed over to Dr Sisir
//             Kumar Bose in a ceremony at Netaji Bhawan.
//           </Text>
//           <Text style={[styles.paragraph, {marginTop: 10}]}>
//             But perhaps the most touching exhibit of all can be found in a small
//             glass cabinet in one corner of the Asia Room—a worn garland that
//             Netaji received in Singapore on October 21, 1943. The garland is a
//             living vestige of the veneration of the leader of the last war of
//             Indian independence by the people he inspired.
//           </Text>
//           <Text style={[styles.paragraph, {marginTop: 10}]}>
//             Moving on, one wall of the Asia Room depicts the INA’s heroic thrust
//             into India’s north-east in 1944.
//           </Text>
//           <Text style={[styles.paragraph, {marginTop: 10}]}>
//             The final wall depicts events in 1945. There are images of Netaji
//             laying the foundation-stone of the INA Martyrs’ Monument on
//             Singapore’s sea-face on July 8, 1945. The memorial, inscribed with
//             Ittafaq, Itmad, Kurbani was inaugurated after Netaji’s departure
//             from Singapore in mid-August, and dynamited by the British in early
//             September, upon their re-occupation of Singapore. There is a
//             facsimile of Netaji’s last Order of the Day as INA Supreme Commander
//             and Head of the Provisional Government of Free India, issued just
//             before his departure from Singapore to Bangkok. The last known
//             photograph of Netaji alighting from his plane at Saigon airport on
//             August 17, 1945 is on display.
//           </Text>
//           <Text style={[styles.paragraph, {marginTop: 10}]}>
//             Before exiting the Asia Room, visitors are treated to a collage of
//             documentary footage that plays on a television screen. In the
//             footage, Netaji arrives in South-East Asia to a rousing welcome by
//             INA officers, men and the Indian and Indian-origin public, addresses
//             a rapturous mass rally of soldiers and civilians in Singapore in
//             July 1943, decorates an INA officer (Major L.S. Mishra) for
//             gallantry on the Arakan front in early 1944, and salutes and
//             addresses a march-past of INA troops leaving Burma to enter and
//             liberate India. The footage concludes with INA columns marching
//             through the forested hills of Manipur, holding their Netaji’s
//             photograph and the national tricolour aloft.
//           </Text>
//           <Text style={[styles.paragraph, {marginTop: 10}]}>
//             A virtual tour of the entire Netaji Museum—Netaji’s bedroom, the
//             Sarat Bose Room and Netaji’s office on the first floor, and the
//             Central Gallery, Europe Room and Asia Room on the second floor--can
//             be accessed by clicking on the six links under ‘Virtual Tour’,
//             located near the top of this website’s Home Page.
//           </Text>
//           <Text style={[styles.paragraph, {marginTop: 10}]}>
//             In addition to the Netaji Museum, Netaji Bhawan has state-of-the-art
//             facilities for NRB conferences and events. Its Sarat Bose Hall,
//             inaugurated in January 1973, has seen innumerable lectures, seminars
//             and cultural performances over the past five decades. The Sarat Bose
//             Hall was beautifully renovated in 2020 and is now both an auditorium
//             which can comfortably seat 100 persons, or an exhibition space, as
//             needed. In January 2018, Professor Mrs Krishna Bose, Chairperson of
//             Netaji Research Bureau, inaugurated the Netaji Pavilion, a 400-seat
//             auditorium which can also be used as an exhibition space, in the
//             plot on the rear side of Netaji Bhawan where the celebrations of
//             Netaji’s birth anniversary have been held every January for over
//             seven decades. Since its inauguration, the Netaji Pavilion has been
//             the site of the birthday celebrations and other major NRB
//             programmes. Both the Sarat Bose Hall and the Netaji Pavilion are
//             equipped with the best sound systems and lighting arrangements.
//           </Text>
//           <Text style={[styles.paragraph, {marginTop: 10}]}>
//             Netaji Research Bureau’s Freedom Library, located on the first floor
//             of Netaji Bhawan, started with Sarat Chandra Bose’s collection of
//             books and has been a valuable resource to historians and scholars of
//             India’s independence movement for over six decades. It has many
//             rare, old books and periodicals, as well as all past issues of NRB’s
//             journal The Oracle, which commenced publication in January 1979 and
//             is in itself a repository of valuable historical material generated
//             through NRB’s conferences and programmes. Recent issues of The
//             Oracle are also available online on our website, netaji.org. In
//             2020, the Freedom Library was named the Krishna Bose Freedom Library
//             in honour of Professor Mrs Krishna Bose.
//           </Text>
//           <Text style={[styles.paragraph, {marginTop: 10}]}>
//             Netaji Research Bureau’s elegantly appointed Conference Room, on the
//             ground floor of Netaji Bhawan, can accommodate 20 persons. It
//             provides a welcoming space for small meetings and seminars, and has
//             hosted many such since the 1970s. The meetings of NRB’s Council are
//             also held here. The room was renamed the Dr Sisir Kumar Bose
//             Conference Room in 2000, and has been renovated to the highest
//             standards in recent years. On the outer wall of the room facing the
//             long ground-floor verandah, a selection of large-sized photographs
//             depicting key moments in Dr Sisir Bose’s life is viewable from the
//             driveway.
//           </Text>
//           <Text style={[styles.paragraph, {marginTop: 10}]}>
//             In addition, Netaji Bhawan contains two office rooms for the use of
//             the NRB Chairperson and the NRB Director, on the first and second
//             floors.
//           </Text>
//           <Text style={[styles.paragraph, {marginTop: 10}]}>
//             Since its founding in 1957 by Dr Sisir Bose, Netaji Research Bureau
//             has grown into a premier, globally known institute of history,
//             politics and international relations, principally through the
//             tireless toil over decades of Sisir and Krishna Bose. Netaji Bhawan
//             is a living monument to India’s greatest hero, just as Sarat Chandra
//             Bose had envisioned.
//           </Text>
//           <Text style={[styles.paragraph, {marginTop: 10}]}>
//             Netaji Research Bureau warmly invites all Indians and non-Indians to
//             visit Netaji Bhawan and explore its Museum, where the soul and
//             spirit of the eternal emperor of Indian hearts resides and inspires.
//           </Text>
//           <Text style={[styles.paragraph, {marginTop: 10}]}>
//             Free admission is always available to large groups such as
//             schoolchildren. The ticket counter is immediately to the right as
//             one enters through the front gate of Netaji Bhawan, and tickets can
//             also be purchased in advance online at netaji.org. A lift (elevator)
//             is available for elderly visitors, and wheelchairs are on hand for
//             those who need one to see the Netaji Museum.
//           </Text>
//           <Text style={[styles.paragraph, {marginTop: 10}]}>
//             The spacious room which has the ticket counter is NRB’s bookshop,
//             which has a wealth of important books on Netaji’s life and struggle
//             in English, Bengali and other Indian languages, in addition to the
//             latest issues of The Oracle and a pictorial history—published on
//             Sisir Kumar Bose’s birth centenary in 2020—of the Netaji Museum.
//             These and music CDs, film DVDs, and souvenir items are available for
//             purchase.
//           </Text>
//           <Text style={[styles.paragraph, {marginTop: 10}]}>Jai Hind!</Text>
//         </View>
//       </ScrollView>
//     </LinearGradient>
//   );
// };
const Aims = () => {
  const [refreshing, setRefreshing] = React.useState(false);
  const onRefresh = React.useCallback(() => {
    setRefreshing(true);
    setTimeout(() => {
      setRefreshing(false);
    }, 2000);
  }, []);
  return (
    <LinearGradient colors={['rgb(33, 31, 31)', 'rgb(88, 72,43)']}>
      <ScrollView
        contentContainerStyle={{flexGrow: 1}}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            style={{backgroundColor: 'transparent'}}
          />
        }>
        <View style={{padding: 10}}>
          <View style={styles.abouImageBox}>
            <Image
              source={require('../../assets/images/aims.png')}
              style={styles.aboutImage}
            />
          </View>
          <Text style={[styles.headingText, {marginBottom: 8, marginTop: 10}]}>
            Aims
          </Text>
          <Text style={styles.paragraph}>
            To undertake and carry on the study of and research about life,
            activities and teachings of Netaji Subhas Chandra Bose.
          </Text>
          <Text style={[styles.paragraph, {marginTop: 10}]}>
            To collect and preserve all intelligence, documents and manuscripts,
            books, leaflets, periodicals, photographs and films, records and
            other objects and materials - relating to Netaji Subhas Chandra
            Bose. To establish and maintain libraries, museums reading rooms,
            laboratories and archives for the preservation, exhibition and study
            of all objects and materials collected by the Bureau and also for
            such other general and special purposes as the Bureau may deem fit.
          </Text>
          <Text style={[styles.paragraph, {marginTop: 10}]}>
            To provide the facilities for students and scholars to research and
            study the life and work of Netaji Subhas Chandra Bose. To promote
            and encourage the study of and research about the history of India,
            her struggle for freedom, its leadership political institutions,
            international relations and allied subjects.
          </Text>
          <Text style={[styles.paragraph, {marginTop: 10}]}>
            To collect and preserve all intelligence, documents, manuscripts,
            books, leaflets, periodicals, photographs, films, records and other
            objects and materials relating in general to the history of India
            and particularly to her struggle for freedom.
          </Text>

          <Text style={[styles.paragraph, {marginTop: 10}]}>
            To establish, maintain and award (either on its own or in
            cooperation with other bodies or persons) scholarships and
            professorships for the study on the life and work of Netaji Subhas
            Chandra Bose and of related political and historical subjects.
          </Text>

          <Text style={[styles.paragraph, {marginTop: 10}]}>
            To take steps for the dissemination of knowledge about the life,
            work and teachings of Netaji Subhas Chandra Bose and to arrange
            lectures, discussions, meetings and exhibitions either generally or
            dealing with the life and work of Netaji Subhas Chandra Bose. To
            print and publish books, periodicals or other publications dealing
            with the life and work of Netaji Subhas Chandra Bose or with
            historical, political and allied subjects which the Bureau thinks
            desirable for the promotion of its objects.
          </Text>

          <Text style={[styles.paragraph, {marginTop: 10}]}>
            To train up personnel for carrying out the objectives of the Bureau
            and to bear the necessary expenses for the purpose.
          </Text>
          <Text style={[styles.paragraph, {marginTop: 10}]}>
            To cooperate and affiliate with other bodies and also to engage in
            such other forms of activities as may be decided upon by the Bureau
            from time to time for the purpose of carrying out all or any of its
            objectives.
          </Text>
        </View>
      </ScrollView>
    </LinearGradient>
  );
};
const Museum = () => {
  const [refreshing, setRefreshing] = React.useState(false);
  const onRefresh = React.useCallback(() => {
    setRefreshing(true);
    setTimeout(() => {
      setRefreshing(false);
    }, 2000);
  }, []);
  return (
    <LinearGradient colors={['rgb(33, 31, 31)', 'rgb(88, 72,43)']}>
      <ScrollView
        contentContainerStyle={{flexGrow: 1}}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            style={{backgroundColor: 'transparent'}}
          />
        }>
        <View style={{padding: 10}}>
          <View style={styles.abouImageBox}>
            <Image
              source={require('../../assets/images/mus-1.png')}
              style={styles.aboutImage}
            />
          </View>
          {/* <Text style={[styles.headingText, { marginBottom:8, marginTop:15}]}>Aims</Text> */}
          <Text style={[styles.paragraph, {marginTop: 10}]}>
            NETAJI BHAWAN in Kolkata, the ancestral house of Subhas Chandra Bose—38/2 Lala Lajpat Rai Sarani, formerly 38/2 Elgin Road—is a place of national pilgrimage for Indians of all regions, faiths and classes. On 23 January 1947, Sarat Chandra Bose, eminent freedom fighter and Netaji's older brother, dedicated this historic house to the nation. The Netaji Museum, established here in 1961 by Netaji Research Bureau under the leadership of Netaji's nephew, Dr Sisir Kumar Bose, is a full-fledged and state-of-the-art biographical museum organised on the basis of a vast amount of photographic, documentary and video materials on Netaji collected by NRB from across the world. A storehouse of inspiration and enlightenment, it attracts hundreds of thousands of visitors every year from throughout India and abroad.
          </Text>
        </View>
        <View style={{padding: 10, marginTop: 0}}>
          <View style={styles.abouImageBox}>
            <Image
              source={require('../../assets/images/mus-2.png')}
              style={styles.aboutImage}
            />
          </View>
          {/* <Text style={[styles.headingText, { marginBottom:8, marginTop:15}]}>Aims</Text> */}
          <Text style={[styles.paragraph, {marginTop: 10}]}>
            The external appearance of Netaji Bhawan, with its traditional pillars and porticos, is that of a typical early 20th-century residential mansion of Bengal. A marble plaque bearing the name of J.N. Bose (Janaki Nath Bose), Netaji's father, who had the house built in 1909, stands at the front entrance. As we enter, a fine profile in relief of Netaji's face, by the artist Sunil Pal, greets us on the right side of the house's front portico. On the left side of the front portico, two pages from Netaji's ‘Political Testament', written in his own hand when he went on hunger strike in prison in November 1940, are inscribed on marble plaques.
          </Text>
          <Text style={[styles.paragraph, {marginTop:4}]}>
            As visitors continue along the driveway, the iconic German-made ‘Wanderer' car in which Sisir Kumar Bose drove his uncle to Gomoh (then in Bihar, now in Jharkhand) on the first leg of Netaji's Great Escape from India in January 1941, is showcased in a custom-built enclosure. This car, manufactured in 1937, is the most famous motor vehicle of India, and was meticulously restored to its original condition on the occasion of the Great Escape's 75th anniversary. It is a magnet for all visitors to Netaji Bhawan.
          </Text>
        </View>
        <View style={{padding:10, marginTop: 0}}>
          <View style={styles.abouImageBox}>
            <Image
              source={require('../../assets/images/mus-3.png')}
              style={styles.aboutImage}
            />
          </View>

          {/* <Text style={[styles.headingText, { marginBottom:8, marginTop:15}]}>Aims</Text> */}
          <Text style={[styles.paragraph, {marginTop:10}]}>
            Opposite the car, on the ground-floor verandah, a big-screen television plays dramatic footage of key moments of Netaji's life—as Congress President, as the Indian National Army's Supreme Commander—and presents significant episodes in Netaji Research Bureau's 65-year history as an institution.
          </Text>
          <Text style={[styles.paragraph, {marginTop:8}]}>
            In the second, main portico of Netaji Bhawan's driveway, stands a replica in red stone of the INA Martyrs' Monument, built on Singapore's sea-face in August 1945 and dynamited by British forces in September 1945 on their re-occupation of Singapore. The Monument is inscribed with the INA motto: Ittefaq (Unity), Itmad (Faith), and Kurbani (Sacrifice).
          </Text>
          <Text style={[styles.paragraph, {marginTop:8}]}>
            From there, visitors turn right and climb up the house's original, wooden staircase to the first floor. There they turn left and walk along the long verandah to Netaji's bedroom, where he lived from October 1937 and from where the Great Escape commenced in January 1941. The room is preserved exactly as it was when he left in January 1941. Janaki Nath Bose's four-poster bed stands alongside the simple cot Netaji used, and the clothes and shoes he left behind are on view, along with his suitcases, his Ayurvedic medicines, and his personal copy of the Bhagavad Gita. The Seikosha (predecessor of Seiko) clock ticks away on the wall.
          </Text>
        </View>

        <View style={{padding:10, marginTop: 0}}>
          <View style={styles.abouImageBox}>
            <Image
              source={require('../../assets/images/mus-5.png')}
              style={styles.aboutImage}
            />
          </View>

          {/* <Text style={[styles.headingText, { marginBottom:8, marginTop:15}]}>Aims</Text> */}
          <Text style={[styles.paragraph, {marginTop: 10}]}>
            The next room, the Sarat Bose Room, contains a treasure-trove of furniture and various personal effects of Sarat Chandra Bose, Netaji's lifelong confidant and greatest political supporter. Photographs of Sarat Chandra Bose's illustrious public life adorn the walls.
          </Text>
          <Text style={[styles.paragraph, {marginTop: 8}]}>
            Exiting the Sarat Bose Room, visitors turn left and walk along the long rear verandah of the first floor and then turn left into a room which was Netaji's office as President of the Indian National Congress in 1938-1939. The walls of this room are painted in the national tricolour, as it was back then. The room is preserved exactly as it was at that time. Visitors can see his working desk with its revolving chair. The glass-cased almirahs in the room are packed with books and journals from the late 1930s, as well as with gifts and mementos he received from visitors as Congress President. A charkha (spinning wheel) stands on one side of his desk, as it did then. The sofas on which visitors sat are also displayed.
          </Text>
          {/* <View style={styles.abouImageBox}>
            <Image
              source={require('../../assets/images/mus-4.png')}
              style={styles.aboutImage}
            />
          </View> */}
        </View>

        <View style={{padding: 10, marginTop: 0}}>
          <View style={styles.abouImageBox}>
            <Image
              source={require('../../assets/images/mus-6.png')}
              style={styles.aboutImage}
            />
          </View>
          <Text style={[styles.paragraph, {marginTop: 10}]}>
           The long front verandah of Netaji Bhawan's first floor is marked with footprints showing the route of Netaji's escape in January 1941. The footprints start just outside the bedroom door and run down the entire length of the corridor, tracing the path Netaji took on tiptoe at 1.30 am on January 17, 1941, to the rear of the house. The house's rear staircase, down which he came to where Sisir had parked the Wanderer car at the rear end of the driveway, is viewed by visitors from the driveway.
          </Text>
          <Text style={[styles.paragraph, {marginTop: 8}]}>
            At the mid-point of the first-floor verandah is the distinctive terrace which juts out over the driveway, above the main portico. A famous 1937 seated photograph of the Bose brothers, Sarat and Subhas, was taken on this terrace, and there are other photographs of Netaji on the terrace. Standing on the terrace, visitors have a fine view in both directions of Netaji Bhawan.
          </Text>
          <Text style={[styles.paragraph, {marginTop: 8}]}>
            The sprawling second (top) floor of Netaji Bhawan is a treasure-trove of photographs, documents and personal effects that bring Netaji's struggle for India's freedom to vivid life. Sisir Bose modelled this life museum on European examples, especially the display of Napoleon's era and rule in the Versailles Palace near Paris.
          </Text>
          <Text style={[styles.paragraph, {marginTop: 8}]}>
            The exhibition of Netaji's life is arranged systematically, in chronological order. The museum is spread across three rooms: the Central Gallery, the Europe Room, and the Asia Room. Special lighting and gallery techniques augment the display. There are three interactive kiosks—two placed in the Central Gallery and one in the Asia Room—which visitors can use to learn about Netaji, and about the history and activities of the Netaji Research Bureau. These are especially popular with children.
          </Text>
        </View>

        <View style={{padding: 10, marginTop: 0}}>
          <View style={styles.abouImageBox}>
            <Image
              source={require('../../assets/images/mus-7.png')}
              style={styles.aboutImage}
            />
          </View>
          <Text style={[styles.paragraph, {marginTop: 10}]}>
            The Central Gallery shows Netaji’s life from his birth until the Great Escape of January 1941. Its starting point is the page from Janaki Nath Bose’s diary of January 23, 1897, which records the birth of Subhas Chandra at around noon. Through pictures and documents, we successively see Subhas as an adolescent with a slightly mystical air, as a student at Cambridge, as a dedicated Swarajist after his return to India, as a political prisoner in Mandalay, Burma, and as GOC of the Volunteer Corps at the Congress’s Calcutta conference in 1928. The military uniform he wore as GOC, complete with cap and boots, is exhibited in a standing glass case. His original passports and objects he brought back from his Burmese captivity—a marble Buddha statuette, a carved teak chair—are among the many exhibits.
          </Text>
          <Text style={[styles.paragraph, {marginTop: 8}]}>
            The next panel depicts Subhas Bose’s time in Europe from 1933 to 1936. During these years outside India, he acted as the ambassador of the Indian freedom movement in Europe. The display shows him visiting European capitals, meeting important personalities, and setting up Indian and friendship associations. Newspaper reports on the youthful leader from India make for interesting reading. The long Indian-style coat, bulky overcoat and caps in which he is seen in numerous photographs in Europe, in 1933-36 and again in end-1937, are exhibited.
          </Text>
          <Text style={[styles.paragraph, {marginTop: 8}]}>
            Back in India, we see Subhas Chandra Bose as Congress President or Rashtrapati at Haripura (Gujarat) in February 1938, and inaugurating the National Planning Committee later that year. His medallion-style presidential tie is among the articles on display. Then comes his rift with Gandhiji in 1939. We read tense passages from the correspondence between the two leaders, while Rabindranath Tagore coronates Subhas Chandra as ‘Deshnayak’.
          </Text>
          <Text style={[styles.paragraph, {marginTop: 8}]}>
            The Central Gallery culminates with the Great Escape. The silk dhoti and chadar which Netaji wore while taking his last meal at 38/2 Elgin Road at about 9 pm on January 16, 1941, are on display, along with the marble plate and bowl from which he ate that meal.
          </Text>
          <Text style={[styles.paragraph, {marginTop: 8}]}>
            At the far end of the Central Gallery, a large-screen television enthrals visitors with footage of Netaji delivering his historic presidential speech at Haripura in 1938, and of him speaking in the aftermath of his resignation from his second, elected term as Congress President in 1939. There is also footage of an interview with Dr Sisir Kumar Bose in which he explains how the Great Escape was planned and executed.
          </Text>
          <Text style={[styles.paragraph, {marginTop: 8}]}>
            From the Central Gallery, the visitor steps through a doorway into the Europe Room, which covers Netaji in Europe from April 1941 to February 1943. The remarkable photograph of Subhas Chandra Bose as Orlando Mazzotta—the Italian pseudo-identity he used to travel to Berlin from Kabul via Samarkand and Moscow—greets the visitor. Directly below it, a glass case has copies of two orders by the highest levels of the British government authorising his assassination. That these orders had been made in the first half of 1941 was unknown until 2005, when the documents were acquired from British archives by the Netaji Research Bureau. There is also a letter he wrote to a friend in Vienna after his arrival in Berlin, in which he asks her to address her reply to ‘O. Mazzotta’.
          </Text>
          <Text style={[styles.paragraph, {marginTop: 8}]}>
            The Europe Room has photographs of Netaji with the officers and soldiers of the Indian Legion formed in wartime Germany, of Netaji in the garden of his residence on Berlin’s Sophienstrasse, and of Netaji meeting Hitler—their only meeting, at Berlin’s Reich Chancellery on May 29, 1942. The Indian-style coat and other clothes worn by Netaji during his stay in wartime Germany are showcased, as is an ornate cigar case he received as a gift from German officials. Publications of the Free India Centre, established under his leadership in Berlin in late 1941, are also on display.
          </Text>
        </View>

        <View style={{padding: 10, marginTop: 0}}>
          <View style={styles.abouImageBox}>
            <Image
              source={require('../../assets/images/mus-8.png')}
              style={styles.aboutImage}
            />
          </View>
          <Text style={[styles.paragraph, {marginTop: 15}]}>
            The Europe Room concludes with thrilling photographs of Netaji on the German U-boat in which he travelled from Europe towards Asia between February and April 1943. There are photographs of him alone on the U-boat’s roof, and photographs of him with the commander of the submarine, Werner Musenberg, and with Abid Hasan, his sole Indian companion on the epic voyage. The late April 1943 photograph of Netaji being transferred in a rubber dinghy in the choppy waters of the Indian Ocean from the U-boat to a waiting Japanese submarine off Madagascar—for the final part of the journey by submarine which ended in Sumatra in mid-May—is also there. Finally, the Europe Room displays a facsimile (with English translation) of the handwritten Bengali letter from Netaji to Sarat Chandra Bose, dated 8 February 1943, in which he informed his brother about his wife and infant daughter.
          </Text>
          <Text style={[styles.paragraph, {marginTop: 8}]}>
            The museum’s Asia Room brings to life the final war of India’s independence in all its drama and heroism. The display begins with Netaji’s arrival in East Asia in May 1943, and his visit to Tokyo during which he secured Japan’s cooperation in the struggle for India’s freedom. He then arrives in Singapore at the beginning of July 1943 and takes over the leadership of the Indian National Army and the Azad Hind Movement. There is a photograph of him with the crew of the Japanese submarine that brought him to East Asia, and a facsimile of the front-page headline in Japanese newspapers announcing his arrival in East Asia.
          </Text>
        </View>

        <View style={{padding: 10, marginTop: 0}}>
          <View style={styles.abouImageBox}>
            <Image
              source={require('../../assets/images/mus-9.png')}
              style={styles.aboutImage}
            />
          </View>
          <Text style={[styles.paragraph, {marginTop: 15}]}>
            Next, there are photographs of him taking the salute at the historic INA parade on Singapore’s Padang (seaside maidan) in early July of 1943. Then come the images of Netaji inspecting the Rani of Jhansi Regiment, the all-female combat force formed at his personal initiative, and of him reading the proclamation of the Provisional Government of Free India (Arzi Hukumat-e Azad Hind) on October 21, 1943. Following on, there are photographs of his visit to Tokyo in early November of 1943, during which he addressed the Greater East Asia Conference and had an audience with Japan’s Emperor. Netaji’s visit to the Andaman Islands, which had come under Azad Hind administration, at the end of December 1943, is depicted, including his inspection of the notorious Cellular Jail, where he paid homage to the countless freedom fighters who had suffered or died there in brutal incarceration.
          </Text>
          <Text style={[styles.paragraph, {marginTop: 8}]}>
            The boots, cap and belt Netaji wore as the INA’s Supreme Commander are on display in the Asia Room. So is the desk and chair he used in his Singapore residence in the second half of 1943.
          </Text>
          <Text style={[styles.paragraph, {marginTop: 8}]}>
            A long glass case placed in the centre of the Asia Room contains the magnificent samurai sword Netaji was given as a gift in Tokyo in November 1943. This sword was brought to India in 1967 by General Fujiwara Iwaichi, who, as a mid-ranking military officer during World War II, was a great supporter of the INA, and handed it over to Dr Sisir Kumar Bose in a ceremony at Netaji Bhawan.
          </Text>
        </View>

        <View style={{padding: 10, marginTop: 0}}>
          <View style={styles.abouImageBox}>
            <Image
              source={require('../../assets/images/mus-10.png')}
              style={styles.aboutImage}
            />
          </View>
          <Text style={[styles.paragraph, {marginTop: 15}]}>
            But perhaps the most touching exhibit of all can be found in a small glass cabinet in one corner of the Asia Room—a worn garland that Netaji received in Singapore on October 21, 1943. The garland is a living vestige of the veneration of the leader of the last war of Indian independence by the people he inspired.
          </Text>
          <Text style={[styles.paragraph, {marginTop: 8}]}>
            Moving on, one wall of the Asia Room depicts the INA’s heroic thrust into India’s north-east in 1944.
          </Text>
          <Text style={[styles.paragraph, {marginTop: 8}]}>
            The final wall depicts events in 1945. There are images of Netaji laying the foundation stone of the INA Martyrs’ Monument on Singapore’s sea-face on July 8, 1945. The memorial, inscribed with Ittafaq, Itmad, Kurbani, was inaugurated after Netaji’s departure from Singapore in mid-August, and dynamited by the British in early September, upon their re-occupation of Singapore. There is a facsimile of Netaji’s last Order of the Day as INA Supreme Commander and Head of the Provisional Government of Free India, issued just before his departure from Singapore to Bangkok. The last known photograph of Netaji alighting from his plane at Saigon airport on August 17, 1945, is on display.
          </Text>
          <Text style={[styles.paragraph, {marginTop: 8}]}>
            Before exiting the Asia Room, visitors are treated to a collage of documentary footage that plays on a television screen. In the footage, Netaji arrives in South-East Asia to a rousing welcome by INA officers, men and the Indian and Indian-origin public, addresses a rapturous mass rally of soldiers and civilians in Singapore in July 1943, decorates an INA officer (Major L.S. Mishra) for gallantry on the Arakan front in early 1944, and salutes and addresses a march-past of INA troops leaving Burma to enter and liberate India.
          </Text>
          <Text style={[styles.paragraph, {marginTop: 8}]}>
            The footage concludes with INA columns marching through the forested hills of Manipur, holding their Netaji’s photograph and the national tricolour aloft.
          </Text>
          <Text style={[styles.paragraph, {marginTop: 8}]}>
            A virtual tour of the entire Netaji Museum—Netaji’s bedroom, the Sarat Bose Room and Netaji’s office on the first floor, and the Central Gallery, Europe Room and Asia Room on the second floor--can be accessed by clicking on the six links under ‘Virtual Tour’, located near the top of this website’s Home Page.
          </Text>
        </View>

        <View style={{padding: 10, marginTop: 0}}>
          <View style={styles.abouImageBox}>
            <Image
              source={require('../../assets/images/mus-12.png')}
              style={styles.aboutImage}
            />
          </View>
          <Text style={[styles.paragraph, {marginTop: 10}]}>
            In addition to the Netaji Museum, Netaji Bhawan has state-of-the-art facilities for NRB conferences and events. It's Sarat Bose Hall, inaugurated in January 1973, has seen innumerable lectures, seminars and cultural performances over the past five decades. The Sarat Bose Hall was beautifully renovated in 2020 and is now both an auditorium that can comfortably seat 100 persons and an exhibition space, as needed. In January 2018, Professor Mrs Krishna Bose, Chairperson of Netaji Research Bureau, inaugurated the Netaji Pavilion, a 400-seat auditorium which can also be used as an exhibition space, in the plot on the rear side of Netaji Bhawan where the celebrations of Netaji’s birth anniversary have been held every January for over seven decades. Since its inauguration, the Netaji Pavilion has been the site of the birthday celebrations and other major NRB programmes. Both the Sarat Bose Hall and the Netaji Pavilion are equipped with the best sound systems and lighting arrangements.
          </Text>
          <Text style={[styles.paragraph, {marginTop: 8}]}>
           Netaji Research Bureau’s Freedom Library, located on the first floor of Netaji Bhawan, started with Sarat Chandra Bose’s collection of books and has been a valuable resource to historians and scholars of India’s independence movement for over six decades. It has many rare, old books and periodicals, as well as all past issues of NRB’s journal The Oracle, which commenced publication in January 1979 and is in itself a repository of valuable historical material generated through NRB’s conferences and programmes. Recent issues of The Oracle are also available online on our website, netaji.org. In 2020, the Freedom Library was named the Krishna Bose Freedom Library in honour of Professor Mrs Krishna Bose.
          </Text>
          <Text style={[styles.paragraph, {marginTop: 8}]}>
           Netaji Research Bureau’s elegantly appointed Conference Room, on the ground floor of Netaji Bhawan, can accommodate 20 persons. It provides a welcoming space for small meetings and seminars, and has hosted many such since the 1970s. The meetings of the NRB’s Council are also held here. The room was renamed the Dr Sisir Kumar Bose Conference Room in 2000, and has been renovated to the highest standards in recent years. On the outer wall of the room facing the long ground-floor verandah, a selection of large-sized photographs depicting key moments in Dr Sisir Bose’s life is viewable from the driveway.
          </Text>
          <Text style={[styles.paragraph, {marginTop: 8}]}>
           In addition, Netaji Bhawan contains two office rooms for the use of the NRB Chairperson and the NRB Director, on the first and second floors.
          </Text>
          <Text style={[styles.paragraph, {marginTop: 8}]}>
           Since its founding in 1957 by Dr Sisir Bose, Netaji Research Bureau has grown into a premier, globally known institute of history, politics and international relations, principally through the tireless toil over decades of Sisir and Krishna Bose. Netaji Bhawan is a living monument to India’s greatest hero, just as Sarat Chandra Bose had envisioned.
          </Text>
        </View>

        <View style={{padding:10, marginTop: 0}}>
          <View style={styles.abouImageBox}>
            <Image
              source={require('../../assets/images/mus-11.png')}
              style={styles.aboutImage}
            />
          </View>
          <Text style={[styles.paragraph, {marginTop: 10}]}>
            Netaji Research Bureau warmly invites all Indians and non-Indians to visit Netaji Bhawan and explore its Museum, where the soul and spirit of the eternal emperor of Indian hearts resides and inspire.
          </Text>
          <Text style={[styles.paragraph, {marginTop: 8}]}>
            The Museum's entry fee is ₹50 for adults and ₹20 for children up to 12 years of age. Free admission is always available to large groups such as schoolchildren. The ticket counter is immediately to the right as one enters through the front gate of Netaji Bhawan, and tickets can also be purchased in advance online at netaji.org. A lift (elevator) is available for elderly visitors, and wheelchairs are on hand for those who need them to see the Netaji Museum.
          </Text>
          <Text style={[styles.paragraph, {marginTop: 8}]}>
            The spacious room which has the ticket counter is NRB’s bookshop, which has a wealth of important books on Netaji’s life and struggle in English, Bengali and other Indian languages, in addition to the latest issues of The Oracle and a pictorial history—published on Sisir Kumar Bose’s birth centenary in 2020—of the Netaji Museum. These and music CDs, film DVDs, and souvenir items are available for purchase.
          </Text>
          <Text style={[styles.paragraph, {marginTop: 8}]}>Jai Hind!</Text>
        </View>

        <View style={{padding: 20, backgroundColor: Colors.black}}>
          <Text
            style={[
              styles.headingText,
              {
                marginBottom: 8,
                marginTop: 15,
                fontSize: 25,
                textTransform: 'none',
              },
            ]}>
            The Netaji Museum entry is INR40 for adults and INR20 for children
            up to 12 years of age.
          </Text>
        </View>
      </ScrollView>
    </LinearGradient>
  );
};
function Tabs() {
  return (
    <Tab.Navigator
      initialRouteName="Museum"
      screenOptions={{
        tabBarAndroidRipple: {borderless: false},
        tabBarLabelStyle: {
          fontSize: Size.sm,
          fontFamily: FontsPrimery.medium,
          textTransform: 'capitalize',
        },
        tabBarActiveTintColor: Colors.yellow,
        tabBarInactiveTintColor: Colors.white,
        tabBarIndicatorStyle: {backgroundColor: Colors.yellow, height: 3},
        tabBarItemStyle: {
          borderBottomWidth: 1,
          borderBottomColor: 'rgba(255,255,255,0.2)',
        },
        tabBarStyle: {
          shadowRadius: 0,
          shadowColor: 'transparent',
          backgroundColor: 'transparent',
        },
      }}>
      {/* <Tab.Screen name="History" component={History} /> */}
      <Tab.Screen name="Museum" component={Museum} />
      <Tab.Screen name="Aims" component={Aims} />
    </Tab.Navigator>
  );
}

const NrbScreen = () => {
  return (
    <SafeAreaView style={[styles.container]}>
      <StatusBar
        backgroundColor="transparent"
        translucent={true}
        barStyle="light-content"
      />

      <View style={{flex: 1, paddingTop: 90}}>
        <Tabs />
      </View>
    </SafeAreaView>
  );
};

export default NrbScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.black,
    position: 'relative',
  },
  headingText: {
    fontSize: Size.lg,
    color: Colors.white,
    fontFamily: FontsPrimery.regular,
    marginBottom: 15,
    textTransform: 'capitalize',
  },
  paragraph: {
    fontSize: Size.sm,
    color: Colors.white,
    lineHeight: 23,
    fontFamily: FontsSecondary.regular,
  },
  abouImageBox: {width: '100%', height: 320},
  aboutImage: {objectFit: 'contain', width: '100%', height: '100%'},
});
