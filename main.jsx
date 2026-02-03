import Page from './Page.jsx'

import book1_p1 from '../assets/bookCovers/journal_1_cover.PNG'
import book2_p1 from '../assets/bookCovers/journal_2_cover.PNG'
import book3_p1 from '../assets/bookCovers/journal_3_cover.PNG'
import book_back from '../assets/bookCovers/journal_back_cover.PNG'

import logs_robot from '../assets/logsCovers/robot_logs_cover.PNG'
import logs_kiosk_en from '../assets/logsCovers/kiosk_logs_cover_EN.PNG'
import logs_video from '../assets/logsCovers/video_logs_cover.PNG'
import logs_website_en from '../assets/logsCovers/website_logs_cover_EN.PNG'
import logs_special_en from '../assets/logsCovers/special_logs_cover_EN.PNG'
import logs_kiosk_fr from '../assets/logsCovers/kiosk_logs_cover_FR.PNG'
import logs_special_fr from '../assets/logsCovers/special_logs_cover_FR.PNG'
import logs_website_fr from '../assets/logsCovers/website_logs_cover_FR.PNG'

import logs_robot_1 from '../assets/robotLogsPages/robot_logs_p1.PNG'
import logs_robot_3 from '../assets/robotLogsPages/robot_logs_p3.PNG'

import logs_robot_start_p2 from '../assets/robotLogsPages/robot_logs_start_p2.PNG'
import logs_robot_start_p3 from '../assets/robotLogsPages/robot_logs_start_p3.PNG'
import logs_robot_start_p4 from '../assets/robotLogsPages/robot_logs_start_p4.PNG'
import logs_robot_start_p5 from '../assets/robotLogsPages/robot_logs_start_p5.PNG'
import logs_robot_start_p6 from '../assets/robotLogsPages/robot_logs_start_p6.PNG'
import logs_robot_start_p7 from '../assets/robotLogsPages/robot_logs_start_p7.PNG'
import logs_robot_start_p8 from '../assets/robotLogsPages/robot_logs_start_p8.PNG'
import logs_robot_start_p9 from '../assets/robotLogsPages/robot_logs_start_p9.PNG'
import logs_robot_start_p10 from '../assets/robotLogsPages/robot_logs_start_p10.PNG'

import logs_robot_p5 from '../assets/robotLogsPages/robot_logs_p5.PNG'
import logs_robot_p9 from '../assets/robotLogsPages/robot_logs_p9.PNG'
import logs_robot_p11 from '../assets/robotLogsPages/robot_logs_p11.PNG'
import logs_robot_p13 from '../assets/robotLogsPages/robot_logs_p13.PNG'
import logs_robot_p16_EN from '../assets/robotLogsPages/logs_robot_16_EN.PNG'
import logs_robot_p16_FR from '../assets/robotLogsPages/logs_robot_16_FR.PNG'
import logs_robot_p19_EN from '../assets/robotLogsPages/logs_robot_p19_EN.PNG'
import logs_robot_p19_FR from '../assets/robotLogsPages/logs_robot_p19_FR.PNG'


import default_page from '../assets/defaultPage/default_bg.PNG'
import bill_default from '../assets/robotLogsPages/bill_logs_default_bg.PNG'
import bill_1 from '../assets/robotLogsPages/bill_logs_1.PNG'
import bill_2 from '../assets/robotLogsPages/bill_logs_2.PNG'
import bill_3 from '../assets/robotLogsPages/bill_logs_3.PNG'
import bill_4 from '../assets/robotLogsPages/bill_logs_4.PNG'
import bill_5 from '../assets/robotLogsPages/bill_logs_5.PNG'
import bill_6 from '../assets/robotLogsPages/bill_logs_6.PNG'
import bill_7 from '../assets/robotLogsPages/bill_logs_7.PNG'
import bill_8 from '../assets/robotLogsPages/bill_logs_8.PNG'
import bill_9 from '../assets/robotLogsPages/bill_logs_9.PNG'


import soos_1 from '../assets/robotLogsPages/soos_logs_1.PNG'
import soos_2 from '../assets/robotLogsPages/soos_logs_2.PNG'
import soos_3 from '../assets/robotLogsPages/soos_logs_3.PNG'
import soos_4 from '../assets/robotLogsPages/soos_logs_4.PNG'

import scrapbook_cover_EN from '../assets/scrapbookPages/cover_en_scrapbook.png'
import scrapbook_cover_FR from '../assets/scrapbookPages/cover_fr_scrapbook.png'

import scrapbook_p1 from '../assets/scrapbookPages/scrapbook_p1.png'
import scrapbook_p2 from '../assets/scrapbookPages/scrapbook_p2.png'
import scrapbook_p3 from '../assets/scrapbookPages/scrapbook_p3.png'
import scrapbook_p4 from '../assets/scrapbookPages/scrapbook_p4.png'
import scrapbook_p5 from '../assets/scrapbookPages/scrapbook_p5.png'
import scrapbook_p6 from '../assets/scrapbookPages/scrapbook_p6.png'
import scrapbook_p7 from '../assets/scrapbookPages/scrapbook_p7.png'
import scrapbook_p8 from '../assets/scrapbookPages/scrapbook_p8.png'
import scrapbook_p9 from '../assets/scrapbookPages/scrapbook_p9.png'
import scrapbook_p10 from '../assets/scrapbookPages/scrapbook_p10.png'
import scrapbook_p11 from '../assets/scrapbookPages/scrapbook_p11.png'
import scrapbook_p12 from '../assets/scrapbookPages/scrapbook_p12.png'
import scrapbook_p13 from '../assets/scrapbookPages/scrapbook_p13.png'
import scrapbook_p14 from '../assets/scrapbookPages/scrapbook_p14.png'
import scrapbook_p15 from '../assets/scrapbookPages/scrapbook_p15.png'
import scrapbook_p16 from '../assets/scrapbookPages/scrapbook_p16.png'
import scrapbook_p17 from '../assets/scrapbookPages/scrapbook_p17.png'
import scrapbook_p18 from '../assets/scrapbookPages/scrapbook_p18.png'

import mabel_1 from '../assets/robotLogsPages/mabel_logs_1.PNG'
import mabel_2 from '../assets/robotLogsPages/mabel_logs_2.PNG'
import mabel_3 from '../assets/robotLogsPages/mabel_logs_3.PNG'
import mabel_4 from '../assets/robotLogsPages/mabel_logs_4.PNG'
import mabel_5 from '../assets/robotLogsPages/mabel_logs_5.PNG'

import dipper_1 from '../assets/robotLogsPages/dipper_logs_1.PNG'
import dipper_2 from '../assets/robotLogsPages/dipper_logs_2.PNG'
import dipper_3 from '../assets/robotLogsPages/dipper_logs_3.PNG'
import dipper_4 from '../assets/robotLogsPages/dipper_logs_4.PNG'



export const books = [
    {
        id: 0,
        title: 'first book (scrapbook)',
        pages: [<Page image={book1_p1} isCover></Page>, 
            {en: <Page image={scrapbook_cover_EN}></Page>, fr: <Page image={scrapbook_cover_FR}></Page>},
            <Page image={scrapbook_p1}></Page>, 
            <Page image={scrapbook_p2}></Page>, 
            <Page image={scrapbook_p3}></Page>, 
            <Page image={scrapbook_p4}></Page>, 
            <Page image={scrapbook_p5}></Page>, 
            <Page image={scrapbook_p6}></Page>, 
            <Page image={scrapbook_p7}></Page>, 
            <Page image={scrapbook_p8}></Page>, 
            <Page image={scrapbook_p9}></Page>, 
            <Page image={scrapbook_p10}></Page>, 
            <Page image={scrapbook_p11}></Page>, 
            <Page image={scrapbook_p12}></Page>, 
            <Page image={scrapbook_p13}></Page>, 
            <Page image={scrapbook_p14}></Page>, 
            <Page image={scrapbook_p15}></Page>, 
            <Page image={scrapbook_p16}></Page>, 
            <Page image={scrapbook_p17}></Page>, 
            <Page image={scrapbook_p18}></Page>, 
            <Page image={book_back}></Page>,
            ]
    },
    {
        id: 1,
        title: 'second book (logbook)',
        pages: [<Page image={book2_p1} isCover></Page>, //cover 
            <Page image={logs_robot}></Page>, //robot logs cover
            {
                en: (<Page image={logs_robot_1} textColor="black"> Ford Here. I will be taking up the mantle on writing a journal yet again, 
                as I have found a new subject along my adventures to chronicle. 
                Today, I met a group of bright young minds. …They remind me of myself,
                 in my youth. They’ve recruited over 50 people to collaborate on the building
                  of a robot, it seems. I am told they will be participating in a competition
                   -the CRC- as their captains explained in great detail today. I don’t believe I’ve 
                   experienced a competition of this sort, but perhaps it will be akin to time baby’s trials?
                    Regardless, I’ve decided to track the activities of the robot subteam with this journal,
                     in hopes of </Page>),
                fr: (<Page image={logs_robot_1} textColor="black"> Ici Ford. Je reprends la tenue de ce journal, car j'ai trouvé
                 un nouveau sujet à raconter au fil de mes aventures. Aujourd'hui, j'ai rencontré un groupe de
                  jeunes gens brillants… Ils me rappellent ma jeunesse. Apparemment, ils ont recruté plus de 50 
                  personnes pour collaborer à la construction d'un robot. Ils préparent à participer à une compétition
                   - le CRC - comme leurs capitaines ont expliqué aujourd'hui en détail. Je n'ai jamais participé à 
                   une compétition de ce genre, mais peut-être que ce sera comme les épreuves de Time Baby? Quoi qu'il
                    en soit, j'ai décidé de suivre les activités de l'équipe robotique dans ce journal, 
</Page>)
            }, // page 1 
            {
                en: (<Page image={default_page} textColor="black"> preserving the story of their progress and accomplishments. 
                     Today, their robot lead introduced us to the design process in a most refreshing way.
                      All members worked on sketching a system that could pick up a pyramid-shaped game piece.
                       I admit, after everything that’s happened with Bill… pyramids aren't my favorite solids.
                        But the exercise proved to be a useful endeavor nonetheless, as it was an excellent jumpstart 
                        to the team’s creativity. That’s all for today, but I will continue to chronicle all future meetings of this..
                         “Dawson robotics team”.  </Page>),
                fr: (<Page image={default_page} textColor="black"> dans l'espoir 
                    de conserver la trace de leurs progrès et de leurs réussites. Aujourd'hui, leur capitaine du 
                    robot nous a présenté le processus de conception d'une manière très originale. Tous les membres
                     ont travaillé sur l'esquisse d'un système capable de ramasser une pièce de jeu en forme de pyramide.
                      Je dois avouer qu'après tout ce qui s'est passé avec Bill… les pyramides ne sont pas mes solides 
                      préférées. L'exercice s'est néanmoins révélé utile, car il a parfaitement stimulé la créativité de
                       l'équipe. C'est tout pour aujourd'hui, mais je continuerai à relater toutes les réunions à venir 
                       de cette.. “équipe de Robotique de Dawson”.</Page>)
            }, // page 2

            <Page image={logs_robot_3}></Page>, // page 3. Log 1 robot, done.

            {
                en: (<Page image={logs_robot_start_p2} textColor="black"> A week has gone by since my last entry in this journal, 
                and I am astounded by how fast things are progressing. At this meeting, members were taught to
                 use an online tool, the “CRCWiki” to find the functions they’ll need to pilot their creation. 
                 I was astounded to see that nearly all these young students had their own laptops! Technology
                  has certainly become more widespread in the decades I was away from this dimension. That would
                   have saved me and Fiddleford the trouble of building our own laptops back in our college days!
                    All this to say, I am impressed with the technological skill of this group. Their codes were
                     able to be tested and uploaded to their own   
  </Page>),

  
                fr: (<Page image={logs_robot_start_p2} textColor="black"> Une semaine s'est écoulée depuis ma dernière entrée dans ce
                 journal, et je suis stupéfait de la rapidité des progrès faits par cette équipe. Lors de cette
                  réunion, les membres ont appris à utiliser un outil en ligne, le « CRCWiki », pour trouver
                   les fonctions nécessaires au pilotage de leur création. J'ai été stupéfait de constater
                    que presque tous ces jeunes étudiants possédaient leur propre ordinateur portable ! La 
                    technologie s'est certainement démocratisée au cours des décennies qui ont suivi mon départ
                     de cette dimension. Cela nous aurait évité, à Fiddleford et moi, de devoir construire nos 
                     propres ordinateurs portables à l'époque de 
</Page>)
            }, // page 4

            {
                en: (<Page image={logs_robot_p5} textColor="black"> personal hardware chip that they reserved for this
                      competition - their fittingly named “CRCDuino”. Some of the codes were even tested on their Vault
                       Bot (the robot from their previous year of competing). The students seem to be learning fast.  
  </Page>),

  
                fr: (<Page image={logs_robot_p5} textColor="black"> nos études ! Tout cela pour dire que je suis
                      impressionné par les compétences techniques de ce groupe. Leurs codes ont pu être testés et
                       téléchargés sur leur propre puce informatique, réservée pour cette compétition : la bien nommée 
                       « CRCDuino ». Certains codes ont même été testés sur leur Vault Bot (leur robot de l'année précédente).
                        Ces étudiants semblent apprendre vite. </Page>)
            }, // page 5. Log 2 robot, done.


            {
                en: (<Page image={logs_robot_start_p3} textColor="black"> Today’s meeting allowed me to discover this wondrous
                 new software - Onshape. It seems that in this day and era, computers are able to create 3 dimensional 
                 models now. I did initially worry that this is rendering good old fashioned blueprints obsolete… but 
                 I admit I have now warmed up to this software. The new members created sketches and adding detail to create a part. The experimentation 
                 with Onshape seemed to be a much less mind-numbing way of designing precise measures and parts, which I am 
                 grateful for. These young minds are acquiring quite an impressive set of technical skills!
  </Page>),
                fr: (<Page image={logs_robot_start_p3} textColor="black"> La réunion d'aujourd'hui m'a permis de découvrir un merveilleux logiciel :
                 Onshape. Il semble qu'à cette époque, les ordinateurs sont capables de créer des modèles 3D. J'avais
                  d'abord craint que cela ne rende obsolètes les bons vieux plans… mais je dois avouer que je suis désormais fan
                   de ce logiciel. Les nouveaux membres ont pris plaisir à créer des esquisses,
                    puis à ajouter des détails pour créer une pièce. L'expérimentation avec
                     Onshape s'est avérée être une méthode beaucoup moins fastidieuse pour concevoir des mesures et des pièces précises,
                      et je m'en réjouis. Ces jeunes esprits acquièrent des compétences techniques impressionnantes !
</Page>)
            }, // page 6. Log 3 robot done.
            {
                en: (<Page image={logs_robot_start_p4} textColor="black"> All the members 
                of this team are preparing for next week’s “kickoff”. I am still weary of this competition, as I 
                do not know fully what it shall entail. But the youngsters are all quite excited, and their energy
                 seems to be infectious. To prepare for the launching of their competition, they spent this week
                  disassembling the frame of their robot from the prior competition. Some parts were still left intact however,
                   so their function could be properly explained to the new members. Brilliant foresight! I look forward 
                   to next week’s “kickoff” so I may learn more about the goal these youths are working so hard to pursue. 
  </Page>),
                fr: (<Page image={logs_robot_start_p4} textColor="black"> Tous les 
                membres de l'équipe se préparent pour le lancement de la compétition la semaine prochaine. Je reste 
                un peu anxieux, car j'ignore encore de quoi cette compétition consiste, mais les jeunes sont tous
                 très enthousiastes, et leur énergie est contagieuse. En preparation, 
                 ils ont passé la semaine à démonter la structure de leur robot précédente. Certaines
                  pièces ont toutefois été laissées en place afin d'expliquer leur fonction aux nouveaux membres.
                   Quelle prévoyance! J'attends avec impatience le lancement de la compétition pour
                    en apprendre davantage sur l'objectif que ces jeunes poursuivent avec tant d'ardeur.
</Page>)
            }, // page 7. Log 4 robot done.
            {
                en: (<Page image={logs_robot_start_p5} textColor="black"> We have been KICKED OFF! (Ok, this is perhaps not
                 the best phrasing…) But the brilliant young minds of this team have learned the competition’s
                  goal for this year. I was relieved to hear it was nothing like the time-glatiotor style combat 
                  I had previously (foolishly) been anticipating. The challenge seems to be composed of various
                   tasks the robot needs to accomplish by manipulating large wooden spools. So, it seems fitting 
                   that the team is opting for a “Jack of all trades” strategy, with the goal being to combine
                    multiple systems that each have multiple uses to complete the varied game objectives, merging 
                    all this into one complete mechanism. Creativity was 
  </Page>),
                fr: (<Page image={logs_robot_start_p5} textColor="black"> Nous avons été "KICKED OFF" ! (Bon, ce n'est peut-être 
                pas la meilleure formulation…) Mais les jeunes esprits brillants de cette équipe ont appris l'objectif
                 de la compétition cette année. J'étais soulagé d'apprendre que ce n'était rien à voir avec le combat
                  interdimensionnel style-gladiateur que j'avais (naïvement) imaginé. Le défi semble consister en diverses 
                  tâches que le robot doit accomplir en manipulant de grandes bobines de bois. Il est donc logique que 
                  l'équipe ai opté pour une stratégie polyvalente, l'objectif étant de combiner plusieurs systèmes aux 
                  usages multiples pour atteindre les différents objectifs du jeu, et de les 
</Page>)
            }, // page 8
            {
                en: (<Page image={logs_robot_p9} textColor="black"> truly alight in the room, as many different
                     systems and ideas were thought up.  </Page>),
                fr: (<Page image={logs_robot_p9} textColor="black" > intégrer dans un mécanisme
                   complet. L'imagination était en ébullition, et de nombreuses idées et systèmes différents ont été proposés.</Page>)
            }, // page 9. Log 5 robot done.
            {
                en: (<Page image={logs_robot_start_p6} textColor="black"> In my many years, I have not often had the chance
                 for moments of respite in my work. So, I was thankful that this meeting gave me the chance 
                 to do so. This week’s task was to begin organizing and documenting all the equipment that 
                 this team keeps in its allotted storage room. The repetitive task helped calm my frazzled mind…
                  The discussion was pleasant as well. In the midst of our categorizing, we continued to discuss 
                  system designs and to bounce ideas back and forth. Everyone is preparing their final mechanism 
                  pitches for next week, when the design will be decided upon.
  </Page>),
                fr: (<Page image={logs_robot_start_p6} textColor="black"> Au cours de mes nombreuses années de travail, j'ai rarement 
                eu l'occasion de me relaxer. J'étais donc reconnaissant que cette réunion me le permette. La tâche
                 de cette semaine consistait à organiser et à documenter tout le matériel que l'équipe stocke dans 
                 son local dédié. Cette tâche répétitive a contribué à apaiser mon esprit surmené… La discussion fut 
                 également agréable. Tout en classant le matériel, nous avons continué à discuter des conceptions de
                  systèmes et à échanger des idées. Chacun prépare sa présentation finale du mécanisme pour la semaine
                   prochaine, date à laquelle la conception sera validée.
</Page>)
            }, // page 10
            
            <Page image={logs_robot_p11}></Page>, // page 11. Log 6 robot, done.

            {
                en: (<Page image={logs_robot_start_p7} textColor="black"> Decisiveness is an important quality to have. I have found 
                that throughout my travels in the mutli-verse, confident decision making has kept me alive more 
                often than any other strategy. So, it seems fitting that it was the theme of today’s meeting as well! 
                All pitched designs have been collected, so today’s mission was to decide which design aspects will 
                be chosen. It was certainly a raucous debate, but I am quite optimistic in the success of the final 
                design. Once decisions were made, it was time to prepare for construction. Our inventory was carefully 
                finalized and organized, to prepare for construction and to log whatever purchases need to be made. 
        
  </Page>),
                fr: (<Page image={logs_robot_start_p7} textColor="black"> Le caractère décisif est une qualité essentielle. J'ai constaté 
                qu'au cours de mes voyages dans le multivers, une prise de décision assurée m'a sauvé la vie plus 
                souvent que toute autre stratégie. Il était donc tout à fait approprié que ce soit le thème de la 
                réunion d'aujourd'hui ! Tous les mechanisms présentés ont été rassemblés ; notre mission du jour était 
                donc de choisir les aspects à retenir. Le débat a été animé, certes, mais je suis plutôt optimiste quant 
                à la réussite du projet final. Une fois les décisions prises, il était temps de préparer la construction.
                 Notre inventaire a été soigneusement finalisé et organisé afin de préparer le chantier 
</Page>)
            }, // page 12 

            {
                en: (<Page image={logs_robot_p13} textColor="black"> The team is on track for construction!
  </Page>),
                fr: (<Page image={logs_robot_p13} textColor="black"> et de recenser
                  tous les achats nécessaires. L'équipe est sur la bonne voie pour la construction !</Page>)
            }, // page 13. Log 7 robot, done.


            {
                en: (<Page image={logs_robot_start_p8} textColor="black"> Today’s meeting was quite polarizing- not literally
                 (haha!), only in organization. Our group was split into 2 teams to more effectively tackle
                  the tasks to do. The first group had the mission of testing all the motors from their prior
                  robot, to assure their functionality. Fortunately, they were successful in activating all 
                  the motors. The second group - the mechanism coordinators, took care of the more theoretical work.
                   They performed calculations to help predict the behavior of the elevator design, as well as adjusting
                    the other robot system implementations according to this predicted behavior. Thanks to their work, 
                    the model was greatly improved.   
 </Page>),
                fr: (<Page image={logs_robot_start_p8} textColor="black"> La réunion d'aujourd'hui à été pas mal polarisant – pas littéralement
                 (haha !), mais plutôt au niveau de l'organisation. Notre groupe a été divisé en deux équipes afin de mieux 
                 répartir les tâches. La première équipe avait pour mission de tester tous les moteurs de leur robot précédent,
                  afin de garantir leur bon fonctionnement - success! 
                  La seconde équipe, les coordinateurs de mécanismes, s'est chargée du travail plus théorique. Ils ont 
                  effectué des calculs pour prédire le comportement de l'ascenseur et ont ajusté les autres 
                  implémentations du système robotique en fonction de cela. Grâce à leur travail, 
                  le modèle a été considérablement amélioré.
</Page>)
            }, // page 14. Log 8 robot, done.
            {
                en: (<Page image={logs_robot_start_p9} textColor="black">  This week’s meeting may have been the greatest task in precision to date.
                I haven’t been involved in such attention to detail since I built my quantum destabilizer, back when Bill 
                was still a threat... Nevertheless, while this task perhaps cannot compare to that, it was still 
                an impressive endeavor in accuracy. The robot team worked tirelessly to complete the implementation
                 details of ALL the robot features- both the electrical essentials and the mechanical components 
                 required to make a fully functional robot. The final result was quite magnificent in the way only 
                 great engineering feats can be.
 </Page>),
                fr: (<Page image={logs_robot_start_p9}textColor="black" > La réunion de cette semaine a peut-être été la tâche 
                la plus exigeante en termes de précision réalisée à date. Je n'avais pas été aussi minutieux 
                depuis la construction de mon déstabilisateur quantique, à l'époque où Bill représentait encore 
                une menace… Néanmoins, même si cette tâche ne peut rivaliser avec celle-ci, elle n'en reste pas 
                moins un effort impressionnant de précision. L'équipe robotique a travaillé sans relâche pour 
                finaliser les détails d'implémentation de TOUTES les fonctionnalités du robot – aussi bien les 
                composants électriques essentiels que les éléments mécaniques nécessaires à son fonctionnement. 
                Le résultat final 
</Page>)
            }, // page 15
            {
                en: (<Page image={logs_robot_p16_EN}textColor="black">  </Page>),
                fr: (<Page image={logs_robot_p16_FR}textColor="black"> était tout simplement magnifique, comme seules les grandes prouesses d'ingénierie 
                peuvent l'être.</Page>)
            }, // page 16. Log 9 robot, done.

            {
                en: (<Page image={logs_robot_start_p10}textColor="black">  INNOVATION! INNOVATION! INNOVATION! And before you ask- 
                NO I HAVE NOT LOST MY MIND (as far as i know… The metal plate in my head is still intact, 
                anyways.) Today’s meeting was all about innovation!  But work must come before play- so the 
                first step of the meeting was assembling the robot's frame, testing the motors, learning to 
                use TPU and putting together and testing the clamps. The sliders were… admittedly challenging.
                 (I’ve defeated category 10 ghosts and yet still we managed to be bested by those damned sliders
                  for 40 minutes-). But nevertheless, we persevered and this led to our innovation! We had a quite 
                  amusing time testing 
 </Page>),
                fr: (<Page image={logs_robot_start_p10}textColor="black"> INNOVATION ! INNOVATION ! INNOVATION ! Et avant que vous
                 ne posiez la question : NON, JE NE SUIS PAS RENDU FOU (enfin, je crois… La plaque de métal dans
                  ma tête est toujours intacte, en tout cas). La réunion d'aujourd'hui était entièrement consacrée 
                  à l'innovation ! Mais le travail précède le plaisir, alors la première étape a consisté à assembler
                   le châssis du robot, tester les moteurs, apprendre à utiliser le TPU et monter et tester les pinces. 
                   Les glissières étaient… il faut bien l'avouer, un vrai défi. (J'ai vaincu des fantômes de catégorie 
                   10 et pourtant, on a réussi à se faire battre par ces fichues glissières pendant 40 minutes!) 
                   Mais 
 </Page>)
            }, // page 17

            {
                en: (<Page image={default_page}textColor="black">  approximately 10 different slider designs, contemplating the idea of dropping 
                  this entirely and using V-Slot wheels instead. That's what trial and error is all about! However, 
                  we were still facing lubrication issues… We did happen to spot a large tub of vaseline in one of 
                  the physics rooms- and a bit of light… borrowing… allowed us to attempt that as a solution. 
                  However, it did not successfully resolve the issue.  Regardless, we made excellent progress 
                  today, and with the competition under a month away, we are prepared to conquer all remaining 
                  issues and to improve and finalize our robot!  </Page>),
                fr: (<Page image={default_page}textColor="black"> malgré tout, on a persévéré et c'est ce qui nous a menés à l'innovation ! On s'est bien amusés à
                    tester une dizaine de modèles de glissières différents, en envisageant même de les abandonner complètement
                     et d'utiliser des roues en V. Essais et erreurs ! 
                     Cependant, nous rencontrions toujours des problèmes de lubrification… Nous avons aperçu un pot de vaseline dans une des salles 
                     de physique et, grâce à un … emprunt…  nous avons 
                     pu le tenter. Malheureusement, cela n'a pas résolu le problème. Néamoins, nous avons
                      fait d'excellents progrès aujourd'hui et, à moins d'un mois de la compétition, nous sommes prêts à 
                      tout surmonter pour finaliser notre robot ! </Page>)
            }, // page 18

            {
                en: (<Page image={logs_robot_p19_EN}> </Page>),
                fr: (<Page image={logs_robot_p19_FR}> </Page>)
            }, // page 19

            {en: <Page image={logs_kiosk_en}></Page>, fr: <Page image={logs_kiosk_fr}></Page>}, // kiosk logs cover

            {
                en: (<Page image={default_page}textColor="magenta">   ☆ Hi, Mabel here! Dipper left his journal unattended again, 
                and I just HAD to write down what happened today and waddles ate my diary. ANYWAYS! I heard dipper 
                and grunkle Ford were going to visit some college robotics team. I was originally going to steal 
                grunkle Stan's car to stock up on googly eyes and yarn, until I heard from Dipper we would have 
                UNLIMITED access to power tools! 
The kiosk team (the one that gets to do crafts AND use power tools) started off by talking about potential
 themes and ideas then we voted on which one to draw a plan for, which ended up being inside out (I suggested
  the use of grappling hooks to move the memory orbs around 
 </Page>),
                fr: (<Page image={default_page}textColor="magenta">  ☆ Salut, c'est Mabel ! Dipper a encore laissé
                 son journal sans surveillance, et j'ai juste DÛ écrire ce qui s'est passé aujourd'hui et Waddles
                  a mangé mon journal. BREF ! J'ai entendu dire que Dipper et Grunkle Ford allaient rendre visite
                   à une équipe de robotique a un C.É.G.E.P.. Au début, j'allais voler la voiture de Grunkle Stan
                    pour acheter plus de yeux remuants, jusqu'à ce que Dipper m'a dit que nous aurions un accès ILLIMITÉ 
                    aux outils électriques ! L'équipe du kiosque (celle qui fait des bricolages ET utilise des 
                    outils électriques) a commencé par parler de thèmes et d'idées potentiels, puis nous avons
                     voté pour lequel dessiner un plan, qui s'est Inside Out (j'ai suggéré 
 </Page>)
            }, //  1.a

            {
                en: (<Page image={mabel_1}textColor="magenta">  easier but they said something about competition 
  "safety" rules)  </Page>),
                fr: (<Page image={mabel_1}textColor="magenta"> d'utiliser des grappins
                      pour déplacer les orbes mémoire plus facilement, mais ils ont parlé des règles de « sécurité »
                      à la compétition)</Page>)
            }, // 1.b

            {
                en: (<Page image={default_page}textColor="magenta">   ☆ Mabel is back again! Waddles ate the new diary I brought so I'm going to use Dipper's journal for the foreseeable future! The kiosk team got to talking about ideas for themes that were pitched and some problems some of them have, I also got to draw some ideas for the Daft-punk theme that Vlad pitched, he's one of the two team captains. As much fun as drawing ideas is, I can't wait to find out what theme they end up choosing so we can finally get to work!
(waddels minions)
</Page>),
                fr: (<Page image={default_page}textColor="magenta">  ☆ Mabel est encore de retour ! Waddles a mangé le nouveau journal que j'ai acheté, donc je vais utiliser le journal de Dipper pour un avenir proche ! L'équipe du kiosque a discuté des idées de thèmes proposés et de certains problèmes que certains d'entre eux posent, j'ai aussi pu dessiner des idées pour le thème Daft-punk que Vlad a proposé, il est l'un des deux capitaines d'équipe. Aussi amusant que soit le dessin d'idées, j'ai hâte de découvrir quel thème ils choisiront pour qu'on puisse enfin s'y mettre !
</Page>)
            }, //  2

            {
                en: (<Page image={default_page}textColor="magenta"> ☆ THEY FINALLY CHOSE A THEME! AND THEY DECIDED TO BASE IT ON GRAVITY FALLS!!! We drew some designs of the mystery shack and people started to give ideas for games and things people can do in the kiosk, I think they call them "interactive elements". We designed some costume ideas for mascots too. They also decided to include my one true love Waddles in the kiosk! They're gonna 3D print mini Waddles to give out to people at the competition.
GO FORTH MY WADDLES MINONS!!!
</Page>),
                fr: (<Page image={default_page}textColor="magenta"> ☆ ILS, J'AI ENFIN CHOISI UN THÈME ! ET ILS ONT DÉCIDÉ DE S'INSPIRER DE GRAVITY FALLS !! Nous avons dessiné quelques designs de lMystery Shack et les gens ont commencé à proposer des idées de jeux et de choses que les gens peuvent faire dans le kiosque, je crois qu'ils appellent ça des « éléments interactifs ». Nous avons aussi conçu quelques idées de costumes pour des mascottes. Ils ont aussi décidé d'inclure mon unique amour Waddles dans le kiosque ! Ils vont imprimer en 3D des mini Waddles pour les distribuer aux participants du concours. ALLEZ, MES PETITS VAINQUEURS !!
 </Page>)
            }, //  3

            {
                en: (<Page image={default_page}textColor="magenta"> ☆ Today we did MORE PLANNING, it's fun to talk about our ideas but I REALLY want to start working hands on things with the others. Anyways today we made a final design for the kiosk and decided what interactive elements to keep. Ian, the kiosk sub-team captain also divided up tasks to each person and everyone helped make the list of supplies they would need for their own projects. I got tasked with writing the logs for kiosk, which I've already been doing unintentionally! I FORSEE THE FUTURE.
 </Page>),
                fr: (<Page image={default_page}textColor="magenta"> ☆ Aujourd'hui, nous avons fait ENCORE PLUS DE PLANIFICATION, c'est amusant de parler de nos idées mais j'ai VRAIMENT envie de commencer à travailler sur les choses pratiques avec les autres. Bref, aujourd'hui, nous avons réalisé un design final pour le kiosque et décidé quels éléments interactifs garder. Ian, le capitaine de la sous-équipe du kiosque, répartit également les tâches entre chaque personne et chacun aida à dresser la liste des fournitures dont ils auraient besoin pour leurs propres projets. J'ai eu la tâche d'écrire les journaux pour le kiosque, ce que je fais déjà sans le vouloir ! JE PRÉVOIS L'AVENIR.
 </Page>)
            }, //  4

            {
                en: (<Page image={mabel_2}textColor="magenta"> ☆ Log number Mabel hasn't been counting, today it was Halloween! Most of the kiosk people were off celebrating but the few that were there went trick or treating at Dawson with people from video! Since we didn't have enough people to move the walls we helped video and ate candy!
 </Page>),
                fr: (<Page image={mabel_2}textColor="magenta"> ☆ Numéro de entrée que Mabel n'a pas compté.. aujourd'hui c'était Halloween ! La plupart des gens du kiosque étaient partis célébrer, mais les rares qui étaient présents sont allés faire du porte-à-porte por des bonbon à Dawson avec des gens de la vidéo ! Comme nous n'avions pas assez de monde pour déplacer les murs, nous avons aidé à filmer et mangé des bonbons !
</Page>)
            }, //  5

            {
                en: (<Page image={mabel_3}textColor="magenta">  ☆ AT LAST I WAS HANDED A POWER TOOL. We got to disassemble a shelf from last year's kiosk to use for the ball toss game in this year's kiosk. We also were given deadlines (spooky) for tasks by Sandra and Vlad. We also went over the tasks, removed some of them and cleared up any confusion about them. Since some people were confused about what was going where.
(Mabel with power tool dissambling shelf)
 </Page>),
                fr: (<Page image={mabel_3}textColor="magenta"> ☆  ENFIN, ON M'A REMIS UN OUTIL ÉLECTRIQUE. Nous avons pu démonter une étagère du kiosque de l'année dernière pour l'utiliser pour le jeu de lancer de balle dans le kiosque de cette année. Sandra et Vlad nous ont aussi donné des délais (effrayants) pour les tâches. Nous avons aussi revu les tâches, supprimé certaines et dissipé toute confusion à leur sujet. Parce que certaines personnes étaient confuses sur ce ou allait où. </Page>)
            }, //  6


            {
                en: (<Page image={default_page}textColor="magenta">  ☆ The kiosk team and I were freed from the depths of the robotics classroom — we went dumpster diving! The school gave us permission to search through the e-waste in shipping. We found TONS of cool stuff, even three working Ipads! We brought all this stuff up to our tiny storage room upstairs on the 6th floor. By the time I got back from telling Dipper and the website team about it, the kiosk team somehow managed to fit it all in the storage room. I still have no idea how to this day….
 </Page>),
                fr: (<Page image={default_page}textColor="magenta"> ☆ L'équipe du kiosque et moi avons été libérés des profondeurs de la salle de robotique — nous sommes allés fouiller dans les poubelles ! L'école nous a donné la permission de fouiller les déchets électroniques dans le “Shipping”. Nous avons trouvé PLEIN de trucs cool, même trois iPads fonctionnels ! Nous avons monté tout cela dans notre minuscule débarras à l'étage, au 6e étage. Quand je suis revenu après en avoir parlé à Dipper et à l'équipe du site, l'équipe du kiosque a réussi à tout faire tenir dans la salle de stockage. Je n'ai toujours aucune idée de comment à ce jour....
 </Page>)
            }, //  7

            <Page image={mabel_4}></Page>, 

            {
                en: (<Page image={default_page}textColor="magenta"> ☆ Hello Dipper's journal… Today the team broke up….Just kidding! Today we actually did split up to work on our own individual tasks! Some people did work on the arcade machine by taking apart old plywood, others made sketches for the ball toss, annoyed Dipper, and worked on the journals for kiosk! They completely finished gluing the covers for the journals 
 </Page>),
                fr: (<Page image={default_page}textColor="magenta"> ☆ Bonjour le journal de Dipper... Aujourd'hui, l'équipe s'est séparée... Je plaisante ! Aujourd'hui, nous nous sommes effectivement séparés pour travailler sur nos propres tâches individuelles ! Certaines personnes ont travaillé sur la machine d'arcade en démontant de vieux contreplaqué, d'autres ont fait des croquis pour le lancer de balle, ont agacé Dipper, et ont travaillé sur les journaux pour le kiosque ! Ils ont complètement fini de coller les couvertures des journaux
 </Page>)
            }, //  8

            {
                en: (<Page image={default_page}textColor="magenta"> ☆ It's winter break! But that doesn't mean 
                the robotics team stops working! This week we worked on putting together the frames of the
                 new walls, it was a hassle since we were seemingly missing parts in our order of the extrusion 
                 (personally I think Vlad forgot to oder them). But we persevered and made do with what parts
                  we had left over form last year. Later on this week we started taking apart the old walls
                   and choosing which plywood pieces were in good enough condition to use again for the walls,
                    the rest were cut up the next week to use for furniture once we got Sam's jigsaw. While we 
                    were waiting we used the hand saw for the smaller beams of
</Page>),
                fr: (<Page image={default_page}textColor="magenta"> ☆ C'est les vacances d'hiver ! Mais cela ne
                 veut pas dire que l'équipe de robotique cesse de fonctionner ! Cette semaine, nous avons travaillé
                  à assembler les cadres des nouveaux murs, ce fut un casse-tête car il semblait nous manquer des pièces
                   dans notre ordre d'extrusion (personnellement, je pense que Vlad a oublié de les ouvrir). Mais nous 
                   avons persévéré et nous sommes débrouillés avec les pièces restantes de la forme l'année dernière.
                    Plus tard cette semaine, nous avons commencé à démonter les vieux murs et à choisir quelles pièces
                     de contreplaqué étaient en assez bon état pour être réutilisées sur les murs, le reste a été découpé
                     la 
 </Page>)
            }, //  9

            {
                en: (<Page image={default_page}textColor="magenta"> wood. The arcade machines 
                    programming was complete, it still needs a little tweeking though, We also got all the animation 
                    done for it! Finally we are almost completed all the furniture but we still have a lot to do!</Page>),
                fr: (<Page image={default_page}textColor="magenta"> semaine suivante pour servir de meubles une fois que nous aurions reçu la scie sauteuse de Sam. 
                     Pendant que nous attendions, nous avons utilisé la scie à main pour les petites poutres en bois. 
                     La programmation des machines d'arcade était terminée, il reste encore un peu de retouche, nous avons 
                     aussi fait toute l'animation ! Enfin, nous avons presque terminé tous les meubles mais il nous 
                     reste encore beaucoup à faire ! </Page>)
            }, //  9b

            <Page image={mabel_5}></Page>, 

            {
                en: (<Page image={default_page}textColor="magenta"> ☆ CRAMMING TIME AHHHHHHHHHHHH! KIOSK PEOPLE PUT UP SOME WALLS THEN WE WENT TO HELP VIDEO FILM, WE ARE RUNNING OUT OF TIME THE DEADLINES HAUNT ME- but its okay we got to paint the arcade machine afterwards, the base painting is all done!
 </Page>),
                fr: (<Page image={default_page}textColor="magenta"> ☆ C'EST LE MOMENT DE DERNIER MOMENT TRAVAIL AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA LES GENS DU KIOSQUE ONT INSTALLÉ DES MURS PUIS NOUS SOMMES ALLÉS AIDER À FILMER LA VIDÉO, NOUS MANQUONS DE TEMPS, LES DÉLAIS ME HANTENT – mais ce n'est pas grave, nous devons peindre la machine d'arcade après, la peinture de base est terminée !
</Page>)
            }, //  10





            {en: <Page image={logs_website_en}></Page>, fr: <Page image={logs_website_fr}></Page>}, // website logs cover
            {
                en: (<Page image={default_page}textColor="blue"> #1 - Dipper here! We’re finally getting started on the
                 website!! A bunch of new members joined our team this year – time to add them all to 
                 the Dawson Robotics organization. Since most of them are new to the programming world,
                  I explained the basics of ReactJS and how to work with Git – that’s what we’ll be using
                   to build the website! As for the programming preliminaries, I showed them some example
                    problems. That way, they all know what to expect for the real programming challenge! 
 </Page>),
                fr: (<Page image={default_page}textColor="blue"> #1 - Ici Dipper! On commence finalement le site 
                web!! Plein de nouveaux membres ont rejoint notre équipe cette année – il est temps 
                de tous les ajouter dans le Dawson Robotics organization. Vu que la plupart d’entre 
                eux sont nouveaux dans le monde de la programmation, j’ai expliqué les bases de ReactJS
                 et comment travailler avec Git – c’est ce qu’on va utiliser pour construire le site web!
                  Pour ce qu’il en est des pré-éliminatoires de programmation, je leur ai montré quelques
                   problèmes en exemple. Comme ça, ils auront une idée de ce à quoi s’attendre pour le 
                   vrai défi de programmation!
 </Page>)
            }, // log 1 website (photos and drawing not included)

            {
                en: (<Page image={default_page}textColor="blue">  #2 - The Github workflow structure for the website
                 is set! Soos helped me explain how branches work to make sure the progress goes smoothly,
                  unlike THAT time… But anyway! We also shared some ideas for the design of the homepage.
                   Soos wanted our website to be inspired by his favorite anime, “Neon Crisis Revelations 
                   Angry Cute Girl: Annihilation”, but we ended up going with something more… simple — 
                   like our town. Gravity Falls is way more interesting than I thought! 
 </Page>),
                fr: (<Page image={default_page}textColor="blue"> # 2 - La structure du flux de travail sur Github a
                 été installée! Soos m’a aidé à expliquer comment fonctionnent les branches pour que le progrès 
                 soit fluide, contrairement à CETTE fois… Mais bref! On a aussi partagé quelques idées pour 
                 la conception de la page d’accueil. Soos voulait que notre site web s’inspire de son 
                 anime préféré, “Neon Crisis Revelations Angry Cute Girl: Annihilation”, mais on a fini
                  par choisir quelque chose de plus… simple – comme notre village. Gravity Falls est 
                  beaucoup plus intéressant que ce que je pensais! </Page>)
            }, // 

            {
                en: (<Page image={default_page}textColor="blue">  #3 - Today’s meeting was awesome! Everyone showed up and we 
                were all so productive!! We had so many ideas for all the pages of the website that we almost ran out
                 of time to share everything! <p></p>
                But I’m getting ahead of myself again. Let me start over:<p></p>
                1) I presented a website that I was already working on to show off more ReactJS tools we can use for our masterpiece.
                <br />2) We tried to come up with different animations and perspectives for the website. Soos kept requesting we add a “Gun-Sword”
                animation, but we told him that’s… not a thing. 
 </Page>),
                fr: (<Page image={default_page}textColor="blue"> #3 - La réunion d’aujourd’hui était géniale!
                 Tout le monde est venu et on était tous super productif!! On avait tellement d'idées
                  pour toutes les pages web qu’on a presque manqué de temps pour tout partager!<p></p>
                Mais je m’emballe un peu. Laissez moi recommencer:<br />
                1) J’ai présenté un site web que j’avais déjà fait pour montrer plus d’outils sur ReactJS 
                qu’on peut utiliser pour notre chef-d’œuvre.
                <br />2)On a essayé de trouver différentes animations et perspectives pour le site web. 
                Soos n'arrêtait pas de demander qu’on ajoute une animation “Pistolet-épée”, mais on lui 
                a dit que ça… n’existait pas. 
 </Page>)
            }, // 

            //ADD PAGE W FIRST 2 MEETING PHOTOS HERE 


            {
                en: (<Page image={default_page}textColor="blue">  We also started using this app, Planka, to organize all our ideas and separate each task. 
                        <br />We managed to decide on a layout for the website by the end of the meeting – including the 
                        graphic designs we would need. Soos seemed a bit disappointed… I hope he’s okay. </Page>),
                fr: (<Page image={default_page}textColor="blue"> On a aussi commencé à utiliser cette application, Planka, pour organiser toutes nos idées 
                et séparer toutes les tâches. 
	<p></p>On a réussi à se décider sur un plan pour le site web vers la fin de la réunion – incluant les concepts 
    graphiques dont nous allons avoir besoin. Soos avait l’air un peu déçu… J'espère qu’il va bien.  </Page>)
            }, //  gun sword drawing if time!!

            {
                en: (<Page image={dipper_1}textColor="blue">  #4 - This time, we talked about the task-separation 
                procedure and setup the Planka. Soos also mentioned the website’s compatibility with both the mobile 
                and desktop versions, and I backed him up, because it actually made sense (surprisingly). 
                So, we made some changes to the main idea for the website (but no shirtless guys, sorry Mabel.)
 </Page>),
                fr: (<Page image={dipper_1}textColor="blue"> #4 - Cette fois, on a parlé de la procédure de séparation 
                de tâche et installé le Planka. Soos a aussi mentionné la compatibilité du site web avec les versions 
                d’appareil mobile et d’ordinateur, et je l’ai soutenu, car ça faisait du sens (étonnamment). Donc, 
                on a fait quelques changements à l'idée principale pour le site web (mais pas d’homme sans chandails,
                 désolé Mabel.)
</Page>)
            },  // good page to have a photo on the bottom
            
            {
                en: (<Page image={dipper_2}textColor="blue"> #5 - Dipper here!.. Again. We officially started working on the website today (for real this time). After talking about the components and elements and interactions and all that technical stuff, we finally separated our tasks and started coding!
 </Page>),
                fr: (<Page image={dipper_2}textColor="blue"> #5 - Ici Dipper!.. Encore. On a officiellement commencé à travailler sur le site web aujourd’hui (pour de vrai cette fois). Après avoir parlé des composants et des éléments et des interactions et de tout le reste, on a finalement séparé nos tâches et commencé à coder!
 </Page>)
            }, //  

            {
                en: (<Page image={default_page}textColor="blue"> #6 - This meeting was pretty similar to our last one. We gave tasks to the people that missed the previous meeting and talked about more design stuff – like the books you’re reading right now! 

But now that we started coding, it is time to have a serious discussion:

Deadlines. 

They’re as scary as Bill – but we can defeat them too if we all work together! 
</Page>),
                fr: (<Page image={default_page}textColor="blue"> #6 - La réunion d’aujourd’hui était plutôt similaire à celle de la semaine dernière. On a donné des tâches aux personnes qui ont manqué la réunion d’avant et parlé de plus de truc de design – comme les livres que vous lisez maintenant!

Mais vu qu’on a commencé à coder, on doit avoir une discussion sérieuse:

Les dates limites.

Elles font aussi peur que Bill – mais on peut aussi les vaincre si on travaille tous ensemble!
</Page>)
            }, //  

            {
                en: (<Page image={dipper_3}textColor="blue">  #7 -Today was calmer than usual. Everyone was busy working on their part, so we talked about how the progress was going and what changes we could make to the website if we happen to run out of time. 

This kinda feels like the calm before the storm, if I’m being honest…

 </Page>),
                fr: (<Page image={dipper_3}textColor="blue"> #7 - C'était plus calme que d’habitude aujourd’hui. Tout le monde était occupé à travailler sur leur partie, donc on a parlé du progrès et des changements qu’on pourrait faire si on manquait de temps pour faire le site web. 

On dirait le calme avant la tempête, pour être honnête…
</Page>)
            }, //  

            {
                en: (<Page image={dipper_4}textColor="blue">  #8 - Last meeting before winter break! 

We’re almost done with the table screen and the books layout – time to start merging to the test branch. We also wanted to include a loading screen, so we discussed that, and… final deadlines. Time to get serious.
 </Page>),
                fr: (<Page image={dipper_4}textColor="blue"> #8 - Dernière réunion avant les vacances d’hiver!

	On a bientôt fini avec la page de la table et la mise en page des livres – il est temps de fusionner les codes à la branche de test. On voulait aussi inclure un écran de chargement, donc on a parlé de ça, et des… dates limites finales. Il est temps de passer aux choses sérieuses.



 </Page>)
            }, //  end of website bit

            
            <Page image={logs_video}></Page>, // video logs cover
           {
                en: (<Page image={bill_default}textColor="black">  I - IT IS GOOD TO BE BACK! I knew I'd get myself out of that HORRIBLE Theraprism, and I mean HORRENDOUS, even i didn't enjoy that torture of “Talking about your feelings”. Who knew all i had to do was become the opposite of what I am and their security system wouldn't recognize me! I still get shivers just thinking about being that boring again.<p></p>
 

It seems my good old pals the Pines family think that shooting me with a rainbow was 
enough to put me away for good but little did those idiots know they were
 going along with my plan to restore my former glory! And now I'm watching 
 them introducing 
 </Page>),
                fr: (<Page image={bill_default}textColor="black"> I -  QUEL PLAISIR D'ÊTRE DE RETOUR ! Je savais que je finirais par me sortir de cet horrible Theraprim, et je veux dire AFFREUSE ! Même moi, je n'ai pas apprécié ce torture de « parler de ses sentiments ». Qui aurait cru qu'il suffisait de devenir l'opposé de ce que je suis pour que leur système de sécurité ne me reconnaisse pas ! J'en ai encore des frissons rien qu'à l'idée d'être à nouveau aussi ennuyeux. <p></p>


Il semblerait que mes vieux amis, la famille Pines, pensent qu'un 
arc-en-ciel suffisait à m'éliminer définitivement, mais ces idiots 
étaient loin de se douter qu'ils participaient à mon plan pour 
retrouver ma gloire 
 </Page>)
            }, //  1

            {
                en: (<Page image={bill_1}textColor="black"> themselves to a college robotics team's film team and talking 
 about experiences in film and theme ideas. Which gives me an opportunity to find 
 a way of putting IQ and the rest of his family's offsprings down for good! </Page>),
                fr: (<Page image={bill_1}textColor="black"> d'antan ! Et maintenant, je les vois se présenter
 à l'équipe cinéma d'une équipe de robotique de C.E.G.E.P et parler 
 de leurs expériences en cinéma et d'idées des thèmes. Ce qui me donne 
 l'occasion de trouver un moyen de me débarrasser une bonne fois pour 
 toutes de IQ et de toute sa famille ! </Page>)
            }, //  1b

            {
                en: (<Page image={bill_default}textColor="black"> II - Welcome back meatsacks! At today’s meeting 
                i almost had a heart attack, well i would have if i had a heart. Why, you ask? 
                NONE OF YOUR BUSINESS! But ill indulge, the video team almost decided to cut 
                me out of their video about gravity falls! I'm half of what's interesting about
                 gravity falls! But, they finally seemed to “lock in” as they say, because they 
                 decided I'm far too much of an icon to not include. They did decide to keep Pinetree 
                 and Shooting star as the protagonist though, I would have made a much better 
                 main character but to each their own. At least Shooting star will bring some 
                 fun and chaos into their video. To be fair they said im just 
 </Page>),
                fr: (<Page image={bill_default}textColor="black"> II - Salut Meatbags ! À la réunion
                 d'aujourd'hui, j'ai failli avoir une crise cardiaque… enfin, j'en aurais eu une si
                  j'avais un cœur. Pourquoi, me demanderez-vous ? Ça ne vous regarde pas ! Mais 
                  je vais vous raconter une petite anecdote : l'équipe vidéo a failli me couper
                   de leur vidéo sur Gravity Falls ! Je suis la moitié de ce qui rend Gravity 
                   Falls si intéressant ! Mais finalement, ils ont décidé de me garder, comme 
                   on dit, parce qu'ils ont estimé que j'étais bien trop emblématique pour être 
                   ignoré. Ils ont quand même décidé de garder Pinetree et Shooting Star comme 
                   protagonistes. J'aurais fait un bien meilleur personnage principal, mais </Page>)
            }, //  2

            {
                en: (<Page image={bill_2}textColor="black"> much too overpowered
                  to have as a large plot point and somehow come to a conclusion in five minutes.
 </Page>),
                fr: (<Page image={bill_2}textColor="black">  bon, 
                   chacun ses goûts. Au moins, Shooting Star apportera un peu de fun et de chaos
                    à leur vidéo. Pour être honnête, ils ont dit que j'étais bien trop puissant 
                    pour constituer un élément important de l'intrigue et qu'ils voulaient absolument 
                    en arriver à une conclusion en cinq minutes. </Page>)
            }, //  2b

            {
                en: (<Page image={bill_default}textColor="black">  III - With the success of my 
                most recent publication, The book of Bill (Buy now on Amazon! DO IT!!), I thought
                 why the hell not, let's give it another go. So  I went in search for inspiration. 
                 What could live up to my previous work and feed my ravenous adoring fans you ask? 
                 Sixer seems to have fallen back into old habits and started worshipping me again 
                 like back in the day, only this time he's brought an entire robotics team of followers,
                  all creating a video all about me. And what better topic to write about than me being 
                  worshipped! I don't know if I have high hopes though, the team can't seem to wrap
                   their head around what happened in Gravity falls 5 years
 </Page>),
                fr: (<Page image={bill_default}textColor="black"> III - Fort du succès de
                 ma dernière publication, Le livre de Bill (Achetez-le vite sur Amazon !
                  FAIS-LE!), je me suis dit : pourquoi pas, essayons encore une fois.. 
                  Je me suis donc mis en quête d'inspiration. Comment égaler mon œuvre 
                  précédente et satisfaire mes fans affamés, me demanderez-vous ? Sixer
                   semble avoir replongé dans ses vieilles habitudes et s'est remis à me 
                   vénérer comme au bon vieux temps. Sauf que cette fois, il a ramené toute 
                   une équipe de robots à sa solde, tous en train de créer une vidéo 
                   entièrement consacrée à moi. Et quel meilleur sujet que celui de
                    l'adoration dont je fais l'objet ! Je ne sais pas si je peux me 
                    permettre
 </Page>)
            }, //  3

            {
                en: (<Page image={bill_3}textColor="black">  ago. Hey! At least Sixer
                    and some other kids named Ian and Sandra seem to get it and are explaining to 
                    the others, they even had my book!
 </Page>),
                fr: (<Page image={bill_3}textColor="black">  d'espérer grand-chose, cependant. L'équipe semble incapable de
                     comprendre ce qui s'est passé dans Gravity Falls il y a 5 ans. Enfin !
                      Au moins, Sixer et quelques autres jeunes, Ian et Sandra, ont l'air d'avoir 
                      compris et expliquent aux autres. Ils avaient même mon livre ! </Page>)
            }, //  3b

            {
                en: (<Page image={bill_default}textColor="black">  IV - Hey, kids, it's me, your old pal and overlord, Bill Cipher! Today the team started deciding what of the many aspects and stories about me to create a video about. Out of all things, Weirdmegddon, creating mayonnaise, and causing a myriad of wars, they chose to do my brief time as Boring Bill. I wish they'd done something more “me”. But hey, any publicity is good publicity. At least some guys named Ian made a test animation of me in my iconic look. The others started making design concepts for Boring Bill. 
 </Page>),
                fr: (<Page image={bill_default}textColor="black"> IV - Hé, les enfants, c'est moi, vos vieux potes et suzerain, Bill Cipher ! Aujourd'hui, l'équipe a commencé à décider sur quoi, parmi les nombreux aspects et histoires à mon sujet, créer une vidéo. Parmi toutes les choses, Weirdmegddon, créer de la mayonnaise, et provoquer une multitude de guerres, ils ont choisi de faire mon bref passage en tant que Boring Bill. J'aurais aimé qu'ils fassent quelque chose de plus « moi ». Mais bon, toute publicité est une bonne publicité. Au moins, un gars nommé Ian ont fait une animation test de moi dans mon look iconique. Les autres ont commencé à créer des concepts de design pour Boring Bill.
 </Page>)
            }, //  4

            {
                en: (<Page image={bill_4}textColor="black">  V - Somehow the team only NOW started writing the script, they seem to be very indecisive. It does seem to be going well. My expectation have significantly increased and if they do not live up to them I will rearrange the functions of their faces. But hey they were also thinking of buying a microphone (spoiler they don't).
 </Page>),
                fr: (<Page image={bill_4}textColor="black"> V - D'une manière ou d'une autre, l'équipe vient seulement de commencer à écrire le scénario, ils semblent très indécis. Ça semble bien se passer. Mes attentes ont considérablement augmenté et s'ils ne sont pas à la hauteur, je réarrangerai les fonctions de leurs visages. Mais bon, ils pensaient aussi à acheter un micro (spoiler, ils ne le font pas). </Page>)
            }, //  5

            <Page image={bill_5}></Page>, 

            {
                en: (<Page image={bill_default}textColor="black">  VI - Wow these kids never stop do they! Its winter break and they are still going. Their dedication to their more reminds me of sixer, he never knew when to take a break did he. DEFINITELY WORKED IN MY FAVOR THOUGH, HA! This first week they FINALLY decided which filming locations to use, made a story board and made some props one of which was incredibly handsome! </Page>),
                fr: (<Page image={bill_default}textColor="black"> VI - Waouh, ces gamins ne s'arrêtent jamais, hein ! C'est les vacances d'hiver et ils continuent encore. Leur dévouement à eux me rappelle plus Sixer, il ne savait jamais quand faire une pause, n'est-ce pas. ÇA A CLAIREMENT JOUÉ EN MA FAVEUR, HA ! Cette première semaine, ils ont ENFIN décidé quels lieux de tournage utiliser, ont fait un storyboard et fabriqué quelques accessoires, dont un incroyablement beau !
</Page>)
            }, //  6

            {
                en: (<Page image={bill_default}textColor="black"> VII - Filming day 1: At last they got to filming, they filmed an entire two scenes!...and then realised they were trash and had to be re-filmed, HA! You’d think they’d look at the footage before filming, but what do im just an all knowing billon year old creature! They were able to borrow a better camera in the end, but they did not have budget for any other kind of filming tools so they had to…be creative, which it most definitely was!
 </Page>),
                fr: (<Page image={bill_default}textColor="black"> VII - Jour de tournage 1 : Enfin, ils ont commencé à tourner, ils ont tourné deux scènes entières... puis ils ont réalisé qu'ils étaient nuls et qu'il fallait les refilmer, HA ! On pourrait croire qu'ils regarderaient les images avant de filmer plus, mais qu'est-ce que je veux dire, je suis juste une créature toute-puissante des milliard d'années ! Ils ont finalement pu emprunter une meilleure caméra, mais ils n'avaient pas de budget pour d'autres outils de tournage, donc ils ont dû... soyez créatif, ce qui était bel et bien le cas !
</Page>)
            }, //  7

            {
                en: (<Page image={bill_default}textColor="black"> VIII -  Filming day 2: Greetings most tolerated readers, the team, surprising finally made an organized schedule. And the realised the library closed early that day but hey at least they got the outside scenes done! Despite their feeble human bodies, they went out in -20 weather, in not winter clothing the actor for shooting star was even in a skirt. Its funny how dumb humans are about they are passionate about! I mean wow look how dead they look!
 </Page>),
                fr: (<Page image={bill_default}textColor="black"> VIII - Jour de tournage 2 : Salutations les lecteurs les plus toléré, l'équipe, étonnamment, a finalement établi un planning organisé. Et ils ont réalisé que la bibliothèque avait fermé tôt ce jour-là, mais au moins ils ont fait les scènes extérieures ! Malgré leur corps humain fragile, ils sortaient par un temps de -20, avec des vêtements pas fait pour l’hiver, l'acteur de shooting star portait même une jupe. C'est drôle à quel point les humains sont stupides sur ce qui les passionne ! Wow, regarde comme ils ont l'air morts !
 </Page>)
            }, //  8

            <Page image={bill_6}></Page>, 

            {
                en: (<Page image={bill_default}textColor="black"> IX - Filming Day 3: They were gonna get the last two scenes done today it was finally going to be and could start editing- then they took too long filming the cabin scene and the library closed and they got kicked out. Man, the library staff is gonna HATE them, no more encyclopedia’s for the robotics kids i guess, HA! They did get the model done for the animation, it turned out quite accurate if you ask me, which of course you would because why wouldnt you, im THE bill cipher!
 </Page>),
                fr: (<Page image={bill_default}textColor="black"> IX - Jour de tournage 3 : Ils allaient finir les deux dernières scènes aujourd'hui, c'était enfin possible et pourraient commencer le montage – puis ils ont mis trop de temps à filmer la scène de la cabane, la bibliothèque a fermé et ils ont été expulsés. Le personnel de la bibliothèque va LES DÉTESTER, plus d'encyclopédies pour les enfants de la robotique, j'imagine, HA ! Ils ont réussi à faire le modèle pour l'animation, il s'est avéré assez exact à mon avis, ce qui bien sûr vous le feriez, car pourquoi ne pas le faire, je suis LE Bill Cipher !
 </Page>)
            }, //  9

            <Page image={bill_7}></Page>, 

            {
                en: (<Page image={bill_8}textColor="black"> X - Filming day 4: They somehow got permission to film again? Maybe this is just the library’s staff’s plan to never come back out of shame. Anyways! They filmed the final take of my ascension,  Maybe all the effort was worth it.
 </Page>),
                fr: (<Page image={bill_8}textColor="black"> X - Jour de tournage 4 : Ils ont obtenu la permission de tourner à nouveau? Peut-être que c'est juste le plan du personnel de la bibliothèque pour les faire ne jamais revenir à cause de la honte. Bref ! Ils ont filmé la dernière prise de mon ascension, peut-être que tous ces efforts en valaient la peine.
 </Page>)
            }, //  10

            {
                en: (<Page image={bill_9}textColor="black"> XI - Editing has begun along with animating, they are VERY behind but they have the motivation that's for sure! Even after MANY uncooperative editing softwares and cloud issues they continued. What loyal fans! And that's the last entry, and ill leave it to 8-ball to edit all of this! SEE YA SUCKERS! </Page>),
                fr: (<Page image={bill_9}textColor="black"> XI - Le montage a commencé en même temps que l'animation, ils sont TRÈS en retard mais ils ont la motivation, c'est sûr ! Même après de nombreux logiciels peu coopératifs et des problèmes cloud, ils ont continué. Quels fans fidèles ! Et c'est la dernière entrée, et je laisse 8-ball éditer tout ça ! À PLUS, LES IDIOTS !
 </Page>)
            }, // 11


            {en: <Page image={logs_special_en}></Page>, fr: <Page image={logs_special_fr}></Page>}, // special logs cover

            {
                en: (<Page image={default_page}textColor="darkgreen">  RECRUITEMENT EFFORTS - Whoa! 
                Hey there dudes! Didn’t see you there! Or well, I guess I can't see you ‘cause this 
                is a journal and all haha. But you know- lots of people have been seeing us lately! 
                It’s pretty rad. The robotics bros have been meeting to plan a strategy for recruiting,
                 and it’s been totally awesome! I helped put up posters! (A few maaaay be upside down… 
                 do you think Stan will notice?) But anyways, everyone’s been working super hard to 
                 find new friends for the team. We went to club fairs, talked to classes, and even 
                 made videos for instagram! (They’re pretty funny- y’all should go check it out dudes! 
                 @dawson_robotics_team) 
 </Page>),
                fr: (<Page image={default_page}textColor="darkgreen"> EFFORTS DE RECRUITEMENT - 
                Waouh ! Salut les gars ! Je ne vous avais pas vus ! Enfin, je suppose que je ne 
                peux pas vous voir, vu que c'est un journal, haha. Mais vous savez quoi ? On a 
                eu du succès ces derniers temps ! C'est vraiment génial. Les gars de la robotique 
                se sont réunis pour élaborer une stratégie de recrutement, et c'était super ! 
                J'ai aidé à afficher les posters ! (Il y en a peut-être quelques-uns à l'envers…
                 Stan va le remarquer ?) Bref, tout le monde a travaillé dur pour recruter de 
                 nouveaux membres pour l'équipe. On est allés à des forums associatifs, on a
                  parlé aux classes et on a même fait des vidéos pour Instagram ! (Elles sont 
                  plutôt drôles, 
 </Page>)
            }, //  recruitement

            {
                en: (<Page image={soos_1}textColor="darkgreen">  That’s all for me- see you guys next time! Love, Soos (XOXO)
 </Page>),
                fr: (<Page image={soos_1}textColor="darkgreen"> allez voir ! @dawson_robotics_team) C'est tout pour moi, à la 
                  prochaine ! Câlins, Soos (XOXO)
 </Page>)
            }, //  recruitement 2

            {
                en: (<Page image={default_page}textColor="darkgreen">  FIRST MEETING - 
                ‘Sup Big Dawgs! Soos here again! This robotics team just had our first 
                official meeting and BROS. IT. WAS. EPIC!! I rate it 4.85 out of 5 pudding
                cups. There were soooo many awesome people- more than 70 I think! We had 
                to use two rooms! All the different captains explained the rules of this 
                CRC thingy- and it seems totally rad! Everyone was super into it. I can’t 
                wait for next week when everyone joins subteams! But can I level with you 
                all? I don't think I can pick one!! They're all too awesome! I might just 
                have to do ‘em all! But fear not- nothing is impossible for Soos, the 
                world’s best handyman! I gotta go- there’s pipes to be fixed and screws 
                that need 

 </Page>),
                fr: (<Page image={default_page}textColor="darkgreen"> RENCONTRE 1 - 
                Salut les amis ! C'est Soos ! L'équipe de robotique vient de tenir sa 
                première réunion officielle et les gars, c'était génial ! Je lui donne
                 4,85 sur 5. Il y avait tellement de monde ! Plus de 70 personnes, je
                  crois ! On a dû utiliser deux salles ! Tous les capitaines ont expliqué 
                  les règles de ce truc de CRC, et ça a l'air vraiment cool ! Tout le monde
                   était à fond. J'ai trop hâte à la semaine prochaine, quand tout le monde 
                   rejoindra les sous-équipes ! Franchement, je n'arrive pas à en choisir une 
                   ! Elles sont toutes trop géniales ! Je vais peut-être toutes les faire ! 
                   Mais pas de panique, rien n'est impossible pour Soos, le meilleur bricoleur 
                   du monde ! 

 </Page>)
            }, // 1st meeting

            {
                en: (<Page image={soos_2}textColor="darkgreen">  screwing, but I’ll see y’all next time!<p></p>Love,
Soos (XOXO) </Page>),
                fr: (<Page image={soos_2}textColor="darkgreen"> Je dois y aller, il y a des tuyaux à réparer et des vis à visser,
                    mais on se voit la prochaine fois ! <p></p>Câlins, Soos (XOXO)
 </Page>)
            }, //  1st meeting 2

            {
                en: (<Page image={default_page}textColor="darkgreen">  THEME PITCHES - ‘Sup 
                dudes! SOOS IS BACK- I just HAD to steal this journal again to tell you guys
                 about these awesome theme pitches!! The energy in here was HYPE. These robot
                 bros are so hard core into their themes! Some of ‘em were pretty epic- I loved 
                 the party dance music! (THE CHILDREN YEARN FOR DAFT PUNK). Some of ‘em were 
                 concerning too! (So many Zelda memes…) BUT BROS. YOU WILL NEVER GUESS WHAT.
                  WAS. PITCHED. These 2 epic dudes pitched Gravity Falls! I dunno why they 
                  want our town as their theme, but I was just happy to be included. Whoa 
                  dudes- if they had never pitched it, would I still be here writing this 
                  journal? Whoa… 
 </Page>),
                fr: (<Page image={default_page}textColor="darkgreen"> PROPOSITION DES THÈMES -
                 Salut les gars ! SOOS EST DE RETOUR ! Il fallait absolument que je pique ce 
                 journal pour vous parler de ces super propositions de thèmes ! L'ambiance 
                 était survoltée. Ces robots sont vraiment à fond dans leurs thèmes ! 
                 Certains étaient carrément épiques – j'ai adoré la musique de fête !
                 (LES ENFANTS RÊVENT DE DAFT PUNK). D'autres étaient un peu inquiétants aussi ! 
                 (Tellement de mèmes Zelda…) MAIS LES GARS. VOUS N'ALLEZ JAMAIS DEVINER CE QUI
                  A ÉTÉ PROPOSÉ. Ces deux mecs géniaux ont proposé Gravity Falls ! Je ne sais 
                  pas pourquoi ils veulent notre ville comme thème, mais j'étais juste content 
                  d'être 
 </Page>)
            }, // theme pitches

            {
                en: (<Page image={soos_3}textColor="darkgreen">  paradox. …But anyways - there's loads of other cool themes
                   in the running too! Night at the museum sounds fun- I wanna be an exhibit! 
                   Anyways, good luck to all the pitchers! MAY THE BEST TEAM WIN DUDES!</Page>),
                fr: (<Page image={soos_3}textColor="darkgreen"> inclus. Waouh les gars – s'ils ne l'avaient jamais proposé, est-ce que
                   je serais encore là à écrire ce journal ? Waouh… paradoxe. …Bref – il y a 
                   plein d'autres thèmes cools en lice ! Une nuit au musée, ça a l'air sympa –
                j'aimerais bien être une pièce d'exposition ! En tout cas, bonne chance à tous
                     les participants ! QUE LA MEILLEURE ÉQUIPE GAGNE !
 </Page>)
            }, //  theme pitches 2

            {
                en: (<Page image={default_page}textColor="darkgreen">  KICKOFF - DUDES! TODAY IS THE DAY! I’m on the way to kickoff with these awesome robotics bros right now! Hi! I’ll just keep writing in this journal for the rest of the event so you dudes know whats up!

<p></p>We've got a team of 9 people heading to kickoff! Noor is meeting us there, so 8 of us are heading through the metro from Dawson. Good vibes!

<p></p>3 stops away from where we get off, this one guy - Phill tries to gaslight our other team members into getting off at the wrong stop. As part of messing around, he jokingly gets off. The doors close. We lost Phill. and HE TOOK RANGU WITH HIM
 </Page>),
                fr: (<Page image={default_page}textColor="darkgreen"> KICKOFF - LES GARS ! C'EST LE JOUR ! Je suis en route pour le coup d'envoi avec mes super potes de robotique ! Salut ! Je vais continuer à écrire dans ce journal pendant le reste de l'événement pour que vous soyez au courant !

<p></p>On est une équipe de 9 personnes à se rendre au coup d'envoi ! Noor nous y rejoint, donc on est 8 à prendre le métro depuis Dawson. Super Sympa !

<p></p>À trois arrêts de notre destination, un gars, Phill, essaie de faire croire aux autres qu'ils vont au mauvais arrêt. Pour déconner, il descend pour rire. Les portes se referment. On a perdu Phill de vue. Et IL A EMPORTÉ RANGU!
 </Page>)
            }, // kickoff

            {
                en: (<Page image={default_page}textColor="darkgreen">  <p></p>The rest of us get off at Sauvé. 5 different people suggest we get a long child leash for the whole team for outings. When we step out, the 121 (our bus) is there. Phill's not there. But we all get on anyways. He can meet us there.

<p></p>.....yeah we got on the wrong bus. Haha, my bad dudes! I’m not great with directions… We're supposed to be going east - we were going west. We realize after 10 minutes and get off and switch to the other side of the road (“VERY LEGALLY! I WAS NOT JAYWALKING IAN.” - Sandra) 
</Page>),
                fr: (<Page image={default_page}textColor="darkgreen"> <p></p>On descend tous à Sauvé. Cinq personnes différentes nous suggèrent d'acheter une longue laisse pour enfant pour toute l'équipe pour les sorties. Quand on sort, le 121 (notre bus) est là. Phill n'est pas là. Mais on monte quand même. Il pourra nous rejoindre là-bas.

<p></p>…ouais, on a pris le mauvais bus. Haha, désolé les gars ! Je suis nulle en orientation… On était censés aller vers l’est, on allait vers l’ouest. On s’en rend compte au bout de 10 minutes, on descend et on traverse de l’autre côté de la route (« JE NE TRAVERSAIS PAS ILLÉGALEMENT IAN ! » – Sandra).  </Page>)
            }, // kickoff

            {
                en: (<Page image={default_page}textColor="darkgreen">  We chant "bus! Bus! BUS!” Aggressively and the bus arrives. The bus driver looks concerned by us but thats OK. 5 minutes later- PHILL GETS ON OUR BUS.

<p></p>.... Well we're back together! :D 

<p></p>Then we're at comp. NATHAN SPOTTED!! We chat a bit with other teams (everyone’s epic!) then sit down for the kickoff explanation.
  <p></p>The rules are explained then there's a question session. 
</Page>),
                fr: (<Page image={default_page}textColor="darkgreen"> On crie « Bus ! Bus ! BUS ! » avec enthousiasme et le bus arrive. Le chauffeur a l’air inquiet, mais ce n’est pas grave. 5 minutes plus tard, PHILL MONTE DANS NOTRE BUS.

<p></p>…Eh bien, nous voilà de nouveau réunis ! :D

<p></p>Ensuite, direction la compétition. Nathan repéré ! On discute un peu avec les autres équipes (vous êtes tous super !) puis on s’installe pour les explications du coup d’envoi.

<p></p>Les règles sont expliquées, puis il y a une séance de questions-réponses.
 </Page>)
            }, // kickoff

            {
                en: (<Page image={soos_4}textColor="darkgreen">  <p></p>After the game explanation, Jerome, Eric and Noor immediately start planning. Everyone starts to think of their own ideas. These guys are so creative!

<p></p>We get our box and head out. No dramatic losses on the way back this time. We all make it home safe! That’s all for me folks! Hope you dudes have a great day, whenever you’re reading this!
 </Page>),
                fr: (<Page image={soos_4}textColor="darkgreen"> <p></p>Après les explications, Jérôme, Éric et Noor se mettent immédiatement à élaborer leur stratégie. Chacun y va de ses idées. Ils sont vraiment créatifs !

<p></p>On récupère notre boîte et on y va. Pas de défaites dramatiques au retour cette fois-ci. On rentre tous sains et saufs ! C’est tout pour moi ! Passez une excellente journée, quel que soit le moment où vous lisez ceci !
 </Page>)
            }, // kickoff

            <Page image={book_back}></Page>,

        ]
    },
    {
        id: 2,
        title: 'third book (team members)',
        pages: [<Page image={book3_p1} isCover></Page>, 
            "p2", "p3", "p4", "p5","p6"] //just add an extra thing here for an extra page. (in whichever book)
    }
]
