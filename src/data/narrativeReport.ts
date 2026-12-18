import { DEFAULT_SOURCES, DEFAULT_YEARS } from './defaultDashboard';
import { odeDistrictData, type RateValue } from './odeDistrictData';
import type { KpiIndicator, SourceLink } from '../types/dashboard';

export type ReportScopeId =
  | 'district'
  | 'high-school'
  | 'jr-high'
  | '6-3'
  | 'k-2'
  | 'preschool'
  | 'state';

export type SubjectId = 'attendance' | 'reading' | 'mathematics';

export interface ScopeMeta {
  id: ReportScopeId;
  label: string;
  fullName: string;
  subjectNoun: string;
  gradeSpanNote: string;
}

export interface SubjectMeta {
  id: SubjectId;
  label: string;
  shortLabel: string;
  dataSourceHint: string;
}

export interface DraftNarrativeCopy {
  /** Plain-language explanation of what this indicator measures */
  whatWeMeasure: string;
  /** Why this measure matters for long-term student success */
  whyItMatters: string;
  /** Editable draft text: completed improvements for this scope & subject */
  improvementsMade: string;
  /** Editable draft text: active improvements currently underway */
  improvementsUnderway: string;
  /** Optional custom override when series has fewer than two data points */
  pendingTrajectoryNote?: string;
  /** Optional custom override explaining pending goal comparison */
  pendingGoalNote?: string;
}

export interface ReportEntry {
  scope: ReportScopeId;
  subject: SubjectId;
  indicator: KpiIndicator;
  targetLabelPrefix: string;
  isStateBenchmark: boolean;
  isProxySeries: boolean;
  proxyNotice?: string;
  draftNarrative: DraftNarrativeCopy;
  sources: SourceLink[];
  sourcingNote: string;
}

export const REPORT_YEARS: string[] = [...DEFAULT_YEARS];

export const REPORT_SCOPES: ScopeMeta[] = [
  {
    id: 'district',
    label: 'District',
    fullName: 'Coos Bay School District',
    subjectNoun: 'The district',
    gradeSpanNote: 'Whole district overview (K–12)',
  },
  {
    id: 'high-school',
    label: 'High School',
    fullName: 'High School',
    subjectNoun: 'High school',
    gradeSpanNote: 'Grades 9–12',
  },
  {
    id: 'jr-high',
    label: 'Jr. High',
    fullName: 'Jr. High',
    subjectNoun: 'Jr. high',
    gradeSpanNote: 'Grades 6–8',
  },
  {
    id: '6-3',
    label: '6–3',
    fullName: 'Grades 3–6',
    subjectNoun: 'Grades 3–6',
    gradeSpanNote: 'Upper elementary (grades 3–6)',
  },
  {
    id: 'k-2',
    label: 'K–2',
    fullName: 'Grades K–2',
    subjectNoun: 'Grades K–2',
    gradeSpanNote: 'Early elementary',
  },
  {
    id: 'preschool',
    label: 'Preschool',
    fullName: 'Preschool',
    subjectNoun: 'Preschool',
    gradeSpanNote: 'Early childhood readiness',
  },
  {
    id: 'state',
    label: 'State',
    fullName: 'Oregon Statewide',
    subjectNoun: 'Oregon statewide',
    gradeSpanNote: 'All Oregon public school students',
  },
];

export const REPORT_SUBJECTS: SubjectMeta[] = [
  {
    id: 'attendance',
    label: 'Attendance',
    shortLabel: 'Attendance',
    dataSourceHint: 'Synergy Attendance / ODE Report Card',
  },
  {
    id: 'reading',
    label: 'Reading',
    shortLabel: 'Reading',
    dataSourceHint: 'STAR ELA / ODE Report Card',
  },
  {
    id: 'mathematics',
    label: 'Mathematics',
    shortLabel: 'Math',
    dataSourceHint: 'STAR Mathematics / ODE Report Card',
  },
];

const EMPTY_10: (number | null)[] = Array.from({ length: REPORT_YEARS.length }, () => null);

function toNumericSeries(raw: RateValue[] | undefined): (number | null)[] {
  return REPORT_YEARS.map((_, idx) => {
    const val = raw?.[idx];
    return typeof val === 'number' && Number.isFinite(val) ? val : null;
  });
}

const coosBayOde = odeDistrictData.districts['1965'];
const statewideOde = odeDistrictData.statewideAverages;

const ODE_CORE_SOURCES: SourceLink[] = DEFAULT_SOURCES.map((s) => ({ ...s }));

const ODE_ACCOUNTABILITY_SOURCES: SourceLink[] = [
  ODE_CORE_SOURCES[0],
  ODE_CORE_SOURCES[2],
];

/**
 * Editable draft narrative copy organized by scope and subject.
 * Replace each `improvementsMade` and `improvementsUnderway` entry once
 * final STAR Mathematics, STAR ELA, and Synergy Attendance narratives are ready.
 */
export const DRAFT_NARRATIVES: Record<
  ReportScopeId,
  Record<SubjectId, DraftNarrativeCopy>
> = {
  district: {
    attendance: {
      whatWeMeasure:
        'This shows how many K–12 students across Coos Bay come to school more than 9 out of every 10 days.',
      whyItMatters:
        'Being in class every day helps students build friendships, stay up to date with lessons, and stay on track to graduate.',
      improvementsMade:
        'Draft — We reached out more often to families, checked attendance earlier across schools, and connected with students who started missing days.',
      improvementsUnderway:
        'Draft — We are using live Synergy Attendance updates with school teams, welcoming morning routines, and practical help to solve barriers that keep kids home.',
    },
    reading: {
      whatWeMeasure:
        'This shows how many Coos Bay students across all grades are reading at or above grade level on STAR ELA.',
      whyItMatters:
        'Strong reading helps students understand every subject, feel confident in class, and keep learning independently all the way through high school.',
      pendingTrajectoryNote:
        'Whole-district reading results across all grades will appear here once STAR ELA data is added.',
      pendingGoalNote:
        'We will share how close we are to our 70.0% reading goal once STAR ELA data is added.',
      improvementsMade:
        'Draft — We aligned reading lessons across grades and started checking in earlier to see which students need extra help.',
      improvementsUnderway:
        'Draft — We are pairing STAR ELA check-ins with small-group reading help, teacher coaching, and daily reading time in every classroom.',
    },
    mathematics: {
      whatWeMeasure:
        'This shows how many Coos Bay students across all grades are doing math at or above grade level on STAR Mathematics.',
      whyItMatters:
        'Good math skills build clear thinking and everyday problem-solving, opening doors to future classes, trades, college, and careers.',
      pendingTrajectoryNote:
        'Whole-district math results across all grades will appear here once STAR Mathematics data is added.',
      pendingGoalNote:
        'We will share how close we are to our 70.0% math goal once STAR Mathematics data is added.',
      improvementsMade:
        'Draft — Teacher teams focused on key math skills, strong number basics, and quick classroom checks to spot where students need a boost.',
      improvementsUnderway:
        'Draft — We are pairing STAR Mathematics check-ins with extra small-group practice, hands-on problem solving, and shared coaching across all grades.',
    },
  },
  'high-school': {
    attendance: {
      whatWeMeasure:
        'This shows how many students in grades 9–12 come to school more than 9 out of every 10 days.',
      whyItMatters:
        'Showing up regularly in high school helps students earn their credits on time, finish strong with a diploma, and build reliable habits for work and college.',
      improvementsMade:
        'Draft — We grew counselor and advisor check-ins, sent timely updates home, and helped students join clubs, sports, and classes they care about.',
      improvementsUnderway:
        'Draft — We are using Synergy Attendance alerts to spot missed days early, pair students with mentors, and offer flexible ways to stay caught up on credits.',
    },
    reading: {
      whatWeMeasure:
        'This shows how many high school students are reading at or above grade level on Pre-ACT and STAR ELA.',
      whyItMatters:
        'Strong high school reading helps teens understand tougher books and articles, write clearly, and feel ready for college, job training, and adult life.',
      pendingTrajectoryNote:
        'High school reading results will appear here once STAR ELA and Pre-ACT data are added.',
      pendingGoalNote:
        'We will share how close we are to our 70.0% high school reading goal once this data is added.',
      improvementsMade:
        'Draft — Teachers added reading and writing practice across English, history, and science so students get more comfortable with complex texts.',
      improvementsUnderway:
        'Draft — We are preparing STAR ELA and Pre-ACT check-ins to guide small-group reading help and build college- and career-ready literacy skills.',
    },
    mathematics: {
      whatWeMeasure:
        'This shows how many high school students are doing math at or above grade level on Pre-ACT and STAR Mathematics.',
      whyItMatters:
        'Solid high school math opens doors to advanced classes, skilled trades, college credit, and confident problem-solving after graduation.',
      pendingTrajectoryNote:
        'High school math results will appear here once STAR Mathematics and Pre-ACT data are added.',
      pendingGoalNote:
        'We will share how close we are to our 70.0% high school math goal once this data is added.',
      improvementsMade:
        'Draft — We lined up Algebra and Geometry classes with built-in extra support so more students stay on track in math.',
      improvementsUnderway:
        'Draft — We are preparing STAR Mathematics and Pre-ACT reviews to fine-tune class placement, tutoring, and extra help during advisory time.',
    },
  },
  'jr-high': {
    attendance: {
      whatWeMeasure:
        'This shows how many junior high students in grades 6–8 come to school more than 9 out of every 10 days.',
      whyItMatters:
        'Steady attendance in junior high helps students stay connected with friends and teachers, keep up in every class, and enter high school with strong habits.',
      improvementsMade:
        'Draft — We increased daily outreach when students miss school, focused on helping every student feel like they belong, and teamed up closely with families.',
      improvementsUnderway:
        'Draft — We are watching Synergy Attendance trends closely during report-card transitions and connecting students with trusted adults and after-school activities.',
    },
    reading: {
      whatWeMeasure:
        'This shows how many junior high students in grades 6–8 are reading at or above grade level on Oregon’s state reading test.',
      whyItMatters:
        'Reading well in junior high bridges elementary basics and high school classes, building stronger vocabulary, focus, and understanding in every subject.',
      improvementsMade:
        'Draft — Teachers built shared vocabulary and careful reading habits into core classes to help growing readers tackle harder material.',
      improvementsUnderway:
        'Draft — We are using STAR ELA check-ins to match students with small-group reading help, fluency practice, and independent reading goals.',
    },
    mathematics: {
      whatWeMeasure:
        'This shows how many junior high students in grades 6–8 are doing math at or above grade level on Oregon’s state math test.',
      whyItMatters:
        'Mastering ratios, problem-solving, and early algebra in grades 6–8 prepares students to feel confident in high school math and future career paths.',
      improvementsMade:
        'Draft — Teachers focused on understanding how math works, building algebra readiness, and walking through common mistakes together.',
      improvementsUnderway:
        'Draft — We are using STAR Mathematics check-ins to build flexible small groups and prepare more students for 8th grade Algebra 1.',
    },
  },
  '6-3': {
    attendance: {
      whatWeMeasure:
        'This shows how many upper elementary students come to school more than 9 out of every 10 days.',
      whyItMatters:
        'Steady attendance keeps learning moving forward, stops small gaps from growing bigger, and builds dependable daily habits early on.',
      improvementsMade:
        'Draft — We partnered closely with families to share why showing up every day matters and celebrated classes with strong attendance.',
      improvementsUnderway:
        'Draft — We are rolling out dedicated grades 3–6 Synergy Attendance tracking with caring support plans when absences start adding up.',
    },
    reading: {
      whatWeMeasure:
        'This shows how many upper elementary students are reading at or above grade level on Oregon’s state reading test.',
      whyItMatters:
        'In grades 3–6, students shift from learning to read to reading to learn. Strong readers explore new ideas more easily across every subject.',
      improvementsMade:
        'Draft — We strengthened phonics, smooth reading practice, story understanding, and regular team check-ins on how every student is progressing.',
      improvementsUnderway:
        'Draft — We are adding grades 3–6 STAR ELA check-ins to tailor small-group reading lessons and catch learning gaps sooner.',
    },
    mathematics: {
      whatWeMeasure:
        'This shows how many upper elementary students are doing math at or above grade level on Oregon’s state math test.',
      whyItMatters:
        'Comfort with multiplication, division, and fractions gives students the tools they need for junior high math and everyday problem-solving.',
      improvementsMade:
        'Draft — Teachers focused on multiplication, division, and fractions using clear visual models and shared lesson planning.',
      improvementsUnderway:
        'Draft — We are adding grades 3–6 STAR Mathematics check-ins to guide small-group practice and help students grow faster before junior high.',
    },
  },
  'k-2': {
    attendance: {
      whatWeMeasure:
        'This shows how many students in kindergarten through second grade come to school more than 9 out of every 10 days.',
      whyItMatters:
        'Being at school regularly in K–2 helps young children feel comfortable, build classroom routines, and learn early reading and math skills on time.',
      improvementsMade:
        'Draft — Schools built warm morning welcomes, shared simple reminders about healthy attendance habits, and partnered closely with families.',
      improvementsUnderway:
        'Draft — We are tracking annual K–2 attendance in Synergy Attendance and reaching out early to help families solve morning or health barriers.',
    },
    reading: {
      whatWeMeasure:
        'This shows how many K–2 students are on track in early reading on local STAR Early Literacy and STAR Reading checks.',
      whyItMatters:
        'Learning letter sounds, reading smoothly, and understanding stories in K–2 gives children a strong start for third grade and a lifelong love of books.',
      pendingTrajectoryNote:
        'K–2 reading results will appear here once STAR Early Literacy and STAR Reading data are added.',
      pendingGoalNote:
        'We will share how close we are to our 70.0% early reading goal once STAR data is added.',
      improvementsMade:
        'Draft — Classrooms focused more time on letter sounds, sounding out words, and daily read-aloud conversations.',
      improvementsUnderway:
        'Draft — We are using STAR Early Literacy and Reading checks to give quick small-group phonics help to every young reader who needs it.',
    },
    mathematics: {
      whatWeMeasure:
        'This shows how many K–2 students are on track in early math on local STAR Early Numeracy and STAR Mathematics checks.',
      whyItMatters:
        'A strong feel for numbers, counting, and simple adding and subtracting in K–2 builds lasting confidence for later grades.',
      pendingTrajectoryNote:
        'K–2 math results will appear here once STAR Early Numeracy and STAR Math data are added.',
      pendingGoalNote:
        'We will share how close we are to our 70.0% early math goal once STAR data is added.',
      improvementsMade:
        'Draft — Teachers added more hands-on counting games, number talks, and simple problem-solving activities in K–2 classrooms.',
      improvementsUnderway:
        'Draft — We are using STAR Mathematics checks to track early number skills and tailor small-group math centers to each child.',
    },
  },
  preschool: {
    attendance: {
      whatWeMeasure:
        'This shows how many preschool children attend more than 9 out of every 10 scheduled school days.',
      whyItMatters:
        'Regular preschool days help little ones build trust with caring adults, practice sharing and routines, and start kindergarten feeling happy and ready.',
      pendingTrajectoryNote:
        'Preschool attendance results will appear here once local Synergy Attendance records are added.',
      pendingGoalNote:
        'We will share how close we are to our 90.0% preschool attendance goal once local data is added.',
      improvementsMade:
        'Draft — Preschool teams built warm drop-off routines, steady daily schedules, and friendly family communication.',
      improvementsUnderway:
        'Draft — We are setting up simple Synergy Attendance summaries for preschool so families receive timely encouragement and support.',
    },
    reading: {
      whatWeMeasure:
        'This shows how many preschool children are building early language, letter, and story skills.',
      whyItMatters:
        'Talking, listening to stories, and noticing letters before kindergarten spark curiosity about books and give children a confident head start in reading.',
      pendingTrajectoryNote:
        'Preschool early reading results will appear here once local readiness data is added.',
      pendingGoalNote:
        'We will share how close we are to our 70.0% early reading goal once local data is added.',
      improvementsMade:
        'Draft — Classrooms wove daily storytime, songs, talking, and playful letter activities into learning centers.',
      improvementsUnderway:
        'Draft — Teachers are lining up simple kindergarten-readiness check-ins to celebrate growth and help children step smoothly into kindergarten.',
    },
    mathematics: {
      whatWeMeasure:
        'This shows how many preschool children are building early counting, sorting, and pattern skills.',
      whyItMatters:
        'Playful number games help young kids get curious about shapes, sizes, and counting long before formal math class begins.',
      pendingTrajectoryNote:
        'Preschool early math results will appear here once local readiness data is added.',
      pendingGoalNote:
        'We will share how close we are to our 70.0% early math goal once local data is added.',
      improvementsMade:
        'Draft — Teachers built hands-on counting, sorting, patterns, and building games into everyday play.',
      improvementsUnderway:
        'Draft — Teams are aligning simple early math check-ins with kindergarten expectations so every child starts with confidence.',
    },
  },
  state: {
    attendance: {
      whatWeMeasure:
        'This shows how many K–12 students across Oregon come to school more than 9 out of every 10 days.',
      whyItMatters:
        'Seeing Oregon’s attendance trend helps our community understand how students statewide are showing up, staying engaged, and preparing to graduate.',
      improvementsMade:
        'Draft — Statewide Oregon data gives a clear picture of how schools across the state are helping students return to regular attendance.',
      improvementsUnderway:
        'Draft — Coos Bay compares local Synergy Attendance progress with Oregon’s trend and 2029–30 goal to keep our targets clear and honest.',
    },
    reading: {
      whatWeMeasure:
        'This shows how many third graders across Oregon are reading at or above grade level on the state reading test.',
      whyItMatters:
        'Third-grade reading is a statewide benchmark because early reading strongly shapes success in every subject through high school.',
      improvementsMade:
        'Draft — Statewide third-grade reading results reflect ongoing reading support efforts in schools across Oregon.',
      improvementsUnderway:
        'Draft — Coos Bay follows both Oregon’s statewide reading benchmark and local STAR ELA progress to see how quickly our readers are growing.',
    },
    mathematics: {
      whatWeMeasure:
        'This shows how many eighth graders across Oregon are doing math at or above grade level on the state math test.',
      whyItMatters:
        'Eighth-grade math gives a statewide snapshot of how ready students are for high school math, hands-on careers, and college.',
      improvementsMade:
        'Draft — Statewide eighth-grade math results set a shared benchmark for students entering high school.',
      improvementsUnderway:
        'Draft — Coos Bay tracks both local STAR Mathematics results and state math progress to close the gap toward Oregon’s 2029–30 goal.',
    },
  },
};

function makeIndicator(
  id: string,
  odeIndex: number | null,
  group: string,
  name: string,
  definition: string,
  methodNote: string,
  target: number,
  values: (number | null)[],
  targetGoalLabel?: string
): KpiIndicator {
  return {
    id,
    odeIndex,
    group,
    name,
    familyQuestion: '',
    definition,
    methodNote,
    target,
    targetStatus: 'Adopted',
    targetGoalLabel,
    values,
  };
}

export const REPORT_MATRIX: Record<ReportScopeId, Record<SubjectId, ReportEntry>> = {
  district: {
    attendance: {
      scope: 'district',
      subject: 'attendance',
      indicator: makeIndicator(
        'rep-district-attendance',
        1,
        'District',
        'K–12 Regular Attendance',
        'Eligible K–12 students across Coos Bay School District who attend more than 90% of their enrolled days.',
        'Published in ODE At-A-Glance Report Card District Aggregate Media CSVs beginning 2022–23. Upcoming updates will incorporate Synergy Attendance.',
        78.3,
        toNumericSeries(coosBayOde?.rates[1])
      ),
      targetLabelPrefix: 'Oregon 2029–30',
      isStateBenchmark: false,
      isProxySeries: false,
      draftNarrative: DRAFT_NARRATIVES.district.attendance,
      sources: ODE_CORE_SOURCES,
      sourcingNote:
        'Showing published ODE Report Card K–12 regular attendance for Coos Bay SD 9 (#1965) through 2025–26. Synergy Attendance data will be added when provided.',
    },
    reading: {
      scope: 'district',
      subject: 'reading',
      indicator: makeIndicator(
        'rep-district-reading',
        null,
        'District',
        'Districtwide Reading (All Grades)',
        'Students across all grades in Coos Bay School District meeting or exceeding reading proficiency on STAR ELA.',
        'Sourced from Coos Bay STAR ELA assessments across all grades.',
        70.0,
        [...EMPTY_10],
        'Coos Bay goal · 70.0%'
      ),
      targetLabelPrefix: 'Coos Bay',
      isStateBenchmark: false,
      isProxySeries: false,
      draftNarrative: DRAFT_NARRATIVES.district.reading,
      sources: [
        {
          id: 'src-star-ela',
          label: 'STAR ELA Assessment Reports (Coos Bay SD 9, all grades — pending upload)',
          url: 'https://www.cbd9.net/',
        },
        ODE_CORE_SOURCES[0],
      ],
      sourcingNote:
        'This view reports whole-district reading across all grades from STAR ELA. Awaiting districtwide STAR ELA dataset upload.',
    },
    mathematics: {
      scope: 'district',
      subject: 'mathematics',
      indicator: makeIndicator(
        'rep-district-math',
        null,
        'District',
        'Districtwide Mathematics (All Grades)',
        'Students across all grades in Coos Bay School District meeting or exceeding mathematics proficiency on STAR Mathematics.',
        'Sourced from Coos Bay STAR Mathematics assessments across all grades.',
        70.0,
        [...EMPTY_10],
        'Coos Bay goal · 70.0%'
      ),
      targetLabelPrefix: 'Coos Bay',
      isStateBenchmark: false,
      isProxySeries: false,
      draftNarrative: DRAFT_NARRATIVES.district.mathematics,
      sources: [
        {
          id: 'src-star-math',
          label: 'STAR Mathematics Assessment Reports (Coos Bay SD 9, all grades — pending upload)',
          url: 'https://www.cbd9.net/',
        },
        ODE_CORE_SOURCES[0],
      ],
      sourcingNote:
        'This view reports whole-district mathematics across all grades from STAR Mathematics. Awaiting districtwide STAR Mathematics dataset upload.',
    },
  },
  'high-school': {
    attendance: {
      scope: 'high-school',
      subject: 'attendance',
      indicator: makeIndicator(
        'rep-hs-attendance',
        null,
        'High School',
        'Grades 9–12 Regular Attendance',
        'High school students attending more than 90% of their enrolled days.',
        'Published in ODE Report Card Accountability Details (Grades 9–12 Regular Attenders for Coos Bay SD 9).',
        90.0,
        [62.2, 67.2, null, null, 51.4, 49.4, 59.0, 54.7, 58.9, null],
        'Coos Bay goal · 90.0%'
      ),
      targetLabelPrefix: 'Coos Bay',
      isStateBenchmark: false,
      isProxySeries: false,
      draftNarrative: DRAFT_NARRATIVES['high-school'].attendance,
      sources: ODE_ACCOUNTABILITY_SOURCES,
      sourcingNote:
        'Showing published ODE Accountability Details Grades 9–12 regular attendance for Coos Bay SD 9 (#1965). COVID-waived 2019–20 and 2020–21 left blank.',
    },
    reading: {
      scope: 'high-school',
      subject: 'reading',
      indicator: makeIndicator(
        'rep-hs-reading',
        null,
        'High School',
        'High School Reading',
        'Percentage of high school students meeting proficiency benchmarks in reading (Pre-ACT / STAR ELA).',
        'Awaiting local STAR ELA / Pre-ACT assessment data upload.',
        70.0,
        [...EMPTY_10],
        'Coos Bay goal · 70.0%'
      ),
      targetLabelPrefix: 'Coos Bay',
      isStateBenchmark: false,
      isProxySeries: false,
      draftNarrative: DRAFT_NARRATIVES['high-school'].reading,
      sources: ODE_ACCOUNTABILITY_SOURCES,
      sourcingNote:
        'Local STAR ELA / Pre-ACT dataset pending. ODE Report Cards publish Grade 11 OSAS ELA rather than Pre-ACT or STAR assessments.',
    },
    mathematics: {
      scope: 'high-school',
      subject: 'mathematics',
      indicator: makeIndicator(
        'rep-hs-math',
        null,
        'High School',
        'High School Mathematics',
        'Percentage of high school students meeting proficiency benchmarks in mathematics (Pre-ACT / STAR Math).',
        'Awaiting local STAR Mathematics / Pre-ACT assessment data upload.',
        70.0,
        [...EMPTY_10],
        'Coos Bay goal · 70.0%'
      ),
      targetLabelPrefix: 'Coos Bay',
      isStateBenchmark: false,
      isProxySeries: false,
      draftNarrative: DRAFT_NARRATIVES['high-school'].mathematics,
      sources: ODE_ACCOUNTABILITY_SOURCES,
      sourcingNote:
        'Local STAR Mathematics / Pre-ACT dataset pending. ODE Report Cards publish Grade 11 OSAS Math rather than Pre-ACT or STAR assessments.',
    },
  },
  'jr-high': {
    attendance: {
      scope: 'jr-high',
      subject: 'attendance',
      indicator: makeIndicator(
        'rep-jh-attendance',
        null,
        'Jr. High',
        'Grades 6–8 Regular Attendance',
        'Middle-grades students attending more than 90% of their enrolled days.',
        'Published in ODE Report Card Accountability Details (Middle Grades 6–8 Regular Attenders for Coos Bay SD 9).',
        90.0,
        [77.1, 72.2, null, null, 53.4, 59.6, 63.1, 58.6, 62.7, null],
        'Coos Bay goal · 90.0%'
      ),
      targetLabelPrefix: 'Coos Bay',
      isStateBenchmark: false,
      isProxySeries: false,
      draftNarrative: DRAFT_NARRATIVES['jr-high'].attendance,
      sources: ODE_ACCOUNTABILITY_SOURCES,
      sourcingNote:
        'Showing published ODE Accountability Details Grades 6–8 regular attendance for Coos Bay SD 9 (#1965). COVID-waived 2019–20 and 2020–21 left blank.',
    },
    reading: {
      scope: 'jr-high',
      subject: 'reading',
      indicator: makeIndicator(
        'rep-jh-reading',
        null,
        'Jr. High',
        'Grades 6–8 Reading',
        'Percentage of junior high students reading at or above grade level on Oregon’s ELA assessment.',
        'Published in ODE Report Card Accountability Details (Middle Grades 6–8 ELA Achievement for Coos Bay SD 9).',
        70.0,
        [41.2, 43.4, null, null, 36.4, 38.2, 35.9, 36.6, 34.8, null],
        'Coos Bay goal · 70.0%'
      ),
      targetLabelPrefix: 'Coos Bay',
      isStateBenchmark: false,
      isProxySeries: false,
      draftNarrative: DRAFT_NARRATIVES['jr-high'].reading,
      sources: ODE_ACCOUNTABILITY_SOURCES,
      sourcingNote:
        'Showing published ODE Accountability Details Grades 6–8 ELA achievement for Coos Bay SD 9 (#1965). STAR ELA updates will supplement this view when provided.',
    },
    mathematics: {
      scope: 'jr-high',
      subject: 'mathematics',
      indicator: makeIndicator(
        'rep-jh-math',
        null,
        'Jr. High',
        'Grades 6–8 Mathematics',
        'Percentage of junior high students performing at or above grade level on Oregon’s math assessment.',
        'Published in ODE Report Card Accountability Details (Middle Grades 6–8 Mathematics Achievement for Coos Bay SD 9).',
        70.0,
        [24.1, 25.9, null, null, 18.8, 18.7, 20.2, 21.3, 19.0, null],
        'Coos Bay goal · 70.0%'
      ),
      targetLabelPrefix: 'Coos Bay',
      isStateBenchmark: false,
      isProxySeries: false,
      draftNarrative: DRAFT_NARRATIVES['jr-high'].mathematics,
      sources: ODE_ACCOUNTABILITY_SOURCES,
      sourcingNote:
        'Showing published ODE Accountability Details Grades 6–8 mathematics achievement for Coos Bay SD 9 (#1965). STAR Mathematics updates will supplement this view when provided.',
    },
  },
  '6-3': {
    attendance: {
      scope: '6-3',
      subject: 'attendance',
      indicator: makeIndicator(
        'rep-63-attendance',
        null,
        '6–3',
        'Grades 3–6 Attendance',
        'Upper elementary regular attendance, currently sourced from ODE’s Elementary Grades K–5 band.',
        'Published in ODE Report Card Accountability Details (Elementary Grades K–5 Regular Attenders for Coos Bay SD 9).',
        90.0,
        [75.1, 74.6, null, null, 44.7, 56.6, 64.9, 65.9, 69.4, null],
        'Coos Bay goal · 90.0%'
      ),
      targetLabelPrefix: 'Coos Bay',
      isStateBenchmark: false,
      isProxySeries: false,
      draftNarrative: DRAFT_NARRATIVES['6-3'].attendance,
      sources: ODE_ACCOUNTABILITY_SOURCES,
      sourcingNote:
        'Showing published ODE Report Card Elementary (K–5) regular attendance for Coos Bay SD 9 (#1965) until grades 3–6 Synergy Attendance data is provided.',
    },
    reading: {
      scope: '6-3',
      subject: 'reading',
      indicator: makeIndicator(
        'rep-63-reading',
        null,
        '6–3',
        'Grades 3–6 Reading',
        'Upper elementary reading proficiency, currently sourced from ODE’s Elementary Grades K–5 ELA band.',
        'Published in ODE Report Card Accountability Details (Elementary Grades K–5 ELA Achievement for Coos Bay SD 9).',
        70.0,
        [35.9, 37.7, null, null, 34.3, 29.8, 28.2, 32.3, 36.4, null],
        'Coos Bay goal · 70.0%'
      ),
      targetLabelPrefix: 'Coos Bay',
      isStateBenchmark: false,
      isProxySeries: false,
      draftNarrative: DRAFT_NARRATIVES['6-3'].reading,
      sources: ODE_ACCOUNTABILITY_SOURCES,
      sourcingNote:
        'Showing published ODE Report Card Elementary (K–5) ELA achievement for Coos Bay SD 9 (#1965) until grades 3–6 STAR ELA data is provided.',
    },
    mathematics: {
      scope: '6-3',
      subject: 'mathematics',
      indicator: makeIndicator(
        'rep-63-math',
        null,
        '6–3',
        'Grades 3–6 Mathematics',
        'Upper elementary math proficiency, currently sourced from ODE’s Elementary Grades K–5 Mathematics band.',
        'Published in ODE Report Card Accountability Details (Elementary Grades K–5 Math Achievement for Coos Bay SD 9).',
        70.0,
        [32.9, 33.6, null, null, 26.8, 24.2, 22.0, 25.8, 27.8, null],
        'Coos Bay goal · 70.0%'
      ),
      targetLabelPrefix: 'Coos Bay',
      isStateBenchmark: false,
      isProxySeries: false,
      draftNarrative: DRAFT_NARRATIVES['6-3'].mathematics,
      sources: ODE_ACCOUNTABILITY_SOURCES,
      sourcingNote:
        'Showing published ODE Report Card Elementary (K–5) math achievement for Coos Bay SD 9 (#1965) until grades 3–6 STAR Mathematics data is provided.',
    },
  },
  'k-2': {
    attendance: {
      scope: 'k-2',
      subject: 'attendance',
      indicator: makeIndicator(
        'rep-k2-attendance',
        0,
        'K–2',
        'Grades K–2 Regular Attendance',
        'Kindergarten through second-grade students attending more than 90% of their enrolled days.',
        'Published directly in ODE Report Card District Aggregate Media CSVs through 2021–22. Beginning 2022–23, ODE shifted media reporting to K–12.',
        82.0,
        toNumericSeries(coosBayOde?.rates[0])
      ),
      targetLabelPrefix: 'Oregon 2029–30',
      isStateBenchmark: false,
      isProxySeries: false,
      draftNarrative: DRAFT_NARRATIVES['k-2'].attendance,
      sources: ODE_CORE_SOURCES,
      sourcingNote:
        'Showing published ODE K–2 regular attendance for Coos Bay SD 9 (#1965) through 2021–22. Years 2022–23 onward await local Synergy Attendance integration.',
    },
    reading: {
      scope: 'k-2',
      subject: 'reading',
      indicator: makeIndicator(
        'rep-k2-reading',
        null,
        'K–2',
        'Grades K–2 Reading',
        'Early elementary literacy readiness measured through local STAR Early Literacy and STAR Reading assessments.',
        'Not published in ODE Report Cards (state testing starts in Grade 3). Awaiting STAR data upload.',
        70.0,
        [...EMPTY_10],
        'Coos Bay goal · 70.0%'
      ),
      targetLabelPrefix: 'Coos Bay',
      isStateBenchmark: false,
      isProxySeries: false,
      draftNarrative: DRAFT_NARRATIVES['k-2'].reading,
      sources: ODE_CORE_SOURCES,
      sourcingNote:
        'Awaiting local STAR Early Literacy and STAR Reading data (statewide ODE assessments begin in grade 3).',
    },
    mathematics: {
      scope: 'k-2',
      subject: 'mathematics',
      indicator: makeIndicator(
        'rep-k2-math',
        null,
        'K–2',
        'Grades K–2 Mathematics',
        'Early elementary numeracy progress measured through local STAR Early Numeracy and STAR Math assessments.',
        'Not published in ODE Report Cards (state testing starts in Grade 3). Awaiting STAR data upload.',
        70.0,
        [...EMPTY_10],
        'Coos Bay goal · 70.0%'
      ),
      targetLabelPrefix: 'Coos Bay',
      isStateBenchmark: false,
      isProxySeries: false,
      draftNarrative: DRAFT_NARRATIVES['k-2'].mathematics,
      sources: ODE_CORE_SOURCES,
      sourcingNote:
        'Awaiting local STAR Mathematics data (statewide ODE assessments begin in grade 3).',
    },
  },
  preschool: {
    attendance: {
      scope: 'preschool',
      subject: 'attendance',
      indicator: makeIndicator(
        'rep-pre-attendance',
        null,
        'Preschool',
        'Preschool Regular Attendance',
        'Preschool students attending more than 90% of scheduled program days.',
        'Local early learning metric (not published in ODE Report Cards). Awaiting Synergy Attendance data.',
        90.0,
        [...EMPTY_10],
        'Coos Bay goal · 90.0%'
      ),
      targetLabelPrefix: 'Coos Bay',
      isStateBenchmark: false,
      isProxySeries: false,
      draftNarrative: DRAFT_NARRATIVES.preschool.attendance,
      sources: ODE_CORE_SOURCES,
      sourcingNote:
        'Awaiting local preschool Synergy Attendance records (not published in ODE Report Cards).',
    },
    reading: {
      scope: 'preschool',
      subject: 'reading',
      indicator: makeIndicator(
        'rep-pre-reading',
        null,
        'Preschool',
        'Preschool Early Reading',
        'Share of preschool learners meeting foundational early literacy and language readiness milestones.',
        'Local early learning metric (not published in ODE Report Cards).',
        70.0,
        [...EMPTY_10],
        'Coos Bay goal · 70.0%'
      ),
      targetLabelPrefix: 'Coos Bay',
      isStateBenchmark: false,
      isProxySeries: false,
      draftNarrative: DRAFT_NARRATIVES.preschool.reading,
      sources: ODE_CORE_SOURCES,
      sourcingNote:
        'Awaiting local preschool early literacy readiness data (not published in ODE Report Cards).',
    },
    mathematics: {
      scope: 'preschool',
      subject: 'mathematics',
      indicator: makeIndicator(
        'rep-pre-math',
        null,
        'Preschool',
        'Preschool Early Math',
        'Share of preschool learners meeting foundational early numeracy and counting readiness milestones.',
        'Local early learning metric (not published in ODE Report Cards).',
        70.0,
        [...EMPTY_10],
        'Coos Bay goal · 70.0%'
      ),
      targetLabelPrefix: 'Coos Bay',
      isStateBenchmark: false,
      isProxySeries: false,
      draftNarrative: DRAFT_NARRATIVES.preschool.mathematics,
      sources: ODE_CORE_SOURCES,
      sourcingNote:
        'Awaiting local preschool early numeracy readiness data (not published in ODE Report Cards).',
    },
  },
  state: {
    attendance: {
      scope: 'state',
      subject: 'attendance',
      indicator: makeIndicator(
        'rep-state-attendance',
        1,
        'State',
        'Oregon Statewide K–12 Regular Attendance',
        'All eligible Oregon K–12 students attending more than 90% of their enrolled days.',
        'Published in ODE At-A-Glance Report Card Statewide All Students summaries starting in 2022–23.',
        78.3,
        toNumericSeries(statewideOde[1])
      ),
      targetLabelPrefix: 'Oregon 2029–30',
      isStateBenchmark: true,
      isProxySeries: false,
      draftNarrative: DRAFT_NARRATIVES.state.attendance,
      sources: ODE_CORE_SOURCES,
      sourcingNote:
        'Showing published Oregon Statewide (All Students) K–12 regular attendance from ODE Report Card data through 2025–26.',
    },
    reading: {
      scope: 'state',
      subject: 'reading',
      indicator: makeIndicator(
        'rep-state-reading',
        2,
        'State',
        'Oregon Statewide Third-Grade Reading',
        'Oregon third graders meeting or exceeding proficiency on the statewide English language arts assessment.',
        'Published in ODE Report Card Statewide All Students summaries (COVID-waived 2019–20 and 2020–21 left blank).',
        52.6,
        toNumericSeries(statewideOde[2])
      ),
      targetLabelPrefix: 'Oregon 2029–30',
      isStateBenchmark: true,
      isProxySeries: false,
      draftNarrative: DRAFT_NARRATIVES.state.reading,
      sources: ODE_CORE_SOURCES,
      sourcingNote:
        'Showing published Oregon Statewide (All Students) third-grade ELA proficiency from ODE Report Card data through 2025–26.',
    },
    mathematics: {
      scope: 'state',
      subject: 'mathematics',
      indicator: makeIndicator(
        'rep-state-math',
        3,
        'State',
        'Oregon Statewide Eighth-Grade Mathematics',
        'Oregon eighth graders meeting or exceeding proficiency on the statewide mathematics assessment.',
        'Published in ODE Report Card Statewide All Students summaries (COVID-waived 2019–20 and 2020–21 left blank).',
        52.0,
        toNumericSeries(statewideOde[3])
      ),
      targetLabelPrefix: 'Oregon 2029–30',
      isStateBenchmark: true,
      isProxySeries: false,
      draftNarrative: DRAFT_NARRATIVES.state.mathematics,
      sources: ODE_CORE_SOURCES,
      sourcingNote:
        'Showing published Oregon Statewide (All Students) eighth-grade mathematics proficiency from ODE Report Card data through 2025–26.',
    },
  },
};

export interface ComputedNarrativeLines {
  trajectoryText: string;
  trajectoryDirection: 'up' | 'down' | 'flat' | 'pending';
  goalStatusText: string;
  goalMet: boolean | null;
  latestYear: string | null;
  latestRate: number | null;
  previousYear: string | null;
  previousRate: number | null;
  deltaPoints: number | null;
  gapToTarget: number | null;
}

/**
 * Derives sentences 1 and 2 directly from the indicator's real data points so
 * trajectory and goal status always match the chart below.
 */
export function computeNarrativeLines(entry: ReportEntry): ComputedNarrativeLines {
  const { indicator, scope, draftNarrative, isStateBenchmark } = entry;
  const scopeMeta = REPORT_SCOPES.find((s) => s.id === scope);
  const subjectLabel = entry.subject === 'mathematics' ? 'mathematics' : entry.subject;
  const noun = scopeMeta?.subjectNoun ?? 'The district';

  const validPoints: Array<{ idx: number; year: string; rate: number }> = [];
  indicator.values.forEach((val, idx) => {
    if (typeof val === 'number' && Number.isFinite(val)) {
      validPoints.push({ idx, year: REPORT_YEARS[idx] ?? '', rate: val });
    }
  });

  if (validPoints.length === 0) {
    return {
      trajectoryText:
        draftNarrative.pendingTrajectoryNote ||
        `${noun} ${subjectLabel} trend data is awaiting upload.`,
      trajectoryDirection: 'pending',
      goalStatusText:
        draftNarrative.pendingGoalNote ||
        `Progress toward the ${indicator.target.toFixed(1)}% goal will be reported once data is available.`,
      goalMet: null,
      latestYear: null,
      latestRate: null,
      previousYear: null,
      previousRate: null,
      deltaPoints: null,
      gapToTarget: null,
    };
  }

  const latest = validPoints[validPoints.length - 1];
  const previous = validPoints.length >= 2 ? validPoints[validPoints.length - 2] : null;
  const delta = previous ? Math.round((latest.rate - previous.rate) * 10) / 10 : null;
  const gap = Math.round((latest.rate - indicator.target) * 10) / 10;

  let trajectoryDirection: 'up' | 'down' | 'flat' | 'pending' = 'flat';
  let trajectoryText = '';
  const verbPrefix = isStateBenchmark ? `${noun} results have` : `${noun} has`;

  if (previous && delta !== null) {
    if (Math.abs(delta) < 0.05) {
      trajectoryDirection = 'flat';
      trajectoryText = `${verbPrefix} stayed about the same in ${subjectLabel}, holding at ${latest.rate.toFixed(1)}% from ${previous.year} to ${latest.year}.`;
    } else if (delta > 0) {
      trajectoryDirection = 'up';
      trajectoryText = `${verbPrefix} grown in ${subjectLabel}, moving up ${delta.toFixed(1)} points from ${previous.rate.toFixed(1)}% in ${previous.year} to ${latest.rate.toFixed(1)}% in ${latest.year}.`;
    } else {
      trajectoryDirection = 'down';
      trajectoryText = `${verbPrefix} declined in ${subjectLabel}, moving down ${Math.abs(delta).toFixed(1)} points from ${previous.rate.toFixed(1)}% in ${previous.year} to ${latest.rate.toFixed(1)}% in ${latest.year}.`;
    }
  } else {
    trajectoryDirection = 'pending';
    trajectoryText = `${noun} ${subjectLabel} was ${latest.rate.toFixed(1)}% in ${latest.year}. A second year of results is needed to show whether scores are rising or falling.`;
  }

  const goalName =
    entry.targetLabelPrefix === 'Oregon 2029–30'
      ? `the Oregon 2029–30 goal of ${indicator.target.toFixed(1)}%`
      : `the Coos Bay goal of ${indicator.target.toFixed(1)}%`;

  const goalVerb = isStateBenchmark ? `${noun} results are` : `${noun} is`;
  const goalMet = gap >= -0.05;
  let goalStatusText = '';

  if (Math.abs(gap) < 0.05) {
    goalStatusText = `${goalVerb} meeting ${goalName}.`;
  } else if (gap > 0) {
    goalStatusText = `${goalVerb} meeting ${goalName} and is ${gap.toFixed(1)} points above the goal.`;
  } else {
    goalStatusText = `${goalVerb} not yet meeting ${goalName} and is ${Math.abs(gap).toFixed(1)} points below the goal.`;
  }

  return {
    trajectoryText,
    trajectoryDirection,
    goalStatusText,
    goalMet,
    latestYear: latest.year,
    latestRate: latest.rate,
    previousYear: previous?.year ?? null,
    previousRate: previous?.rate ?? null,
    deltaPoints: delta,
    gapToTarget: gap,
  };
}

export interface SchoolOptionMeta {
  id: string;
  label: string;
}

export const SCHOOL_TOGGLE_OPTIONS: Partial<Record<ReportScopeId, SchoolOptionMeta[]>> = {
  '6-3': [
    { id: 'both', label: 'Both' },
    { id: 'millicoma', label: 'Millicoma' },
    { id: 'sunset', label: 'Sunset' },
  ],
  'k-2': [
    { id: 'both', label: 'Both' },
    { id: 'eastside', label: 'Eastside' },
    { id: 'madison', label: 'Madison' },
  ],
};

/**
 * Returns the combined entry when `schoolId` is `'both'` (or the scope has no
 * school toggle), or a school-specific entry awaiting that building's data.
 */
export function resolveReportEntry(
  scope: ReportScopeId,
  subject: SubjectId,
  schoolId: string
): ReportEntry {
  const base = REPORT_MATRIX[scope][subject];
  const options = SCHOOL_TOGGLE_OPTIONS[scope];
  if (!options || schoolId === 'both') {
    return base;
  }

  const school = options.find((opt) => opt.id === schoolId);
  if (!school) {
    return base;
  }

  const subjectWord = subject === 'mathematics' ? 'math' : subject;
  const sourceSystem =
    subject === 'attendance'
      ? 'Synergy Attendance'
      : subject === 'reading'
      ? 'STAR ELA'
      : 'STAR Mathematics';

  return {
    ...base,
    indicator: {
      ...base.indicator,
      id: `${base.indicator.id}-${school.id}`,
      odeIndex: null,
      values: [...EMPTY_10],
    },
    draftNarrative: {
      ...base.draftNarrative,
      whatWeMeasure: base.draftNarrative.whatWeMeasure.replace(
        /^This shows how many (upper elementary students|students in kindergarten through second grade|K–2 students)/,
        `This shows how many students at ${school.label}`
      ),
      pendingTrajectoryNote: `${school.label} ${subjectWord} results will appear here once school-level ${sourceSystem} data is added.`,
      pendingGoalNote: `We will share how close ${school.label} is to the ${base.indicator.target.toFixed(1)}% goal once ${sourceSystem} data is added.`,
      improvementsMade: `Draft — Building-level improvements for ${school.label} will be added here alongside ${sourceSystem} results.`,
      improvementsUnderway: `Draft — Ongoing steps underway at ${school.label} to support student growth in ${subjectWord} will be added here.`,
    },
    sourcingNote: `Showing the ${school.label} view. Building-level ${sourceSystem} data is waiting to be added.`,
  };
}

