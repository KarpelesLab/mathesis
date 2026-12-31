import { text as t, type Course } from '../../../courseTypes'
export default {
  id: 'umbrella',
  title: t('Should I pack an umbrella?', 'Faut-il prendre un parapluie ?', '傘を持って行く？'),
  subtitle: t(
    'An app caught eight of the last ten showers. This morning it shows rain. What can you actually expect?',
    'Une appli a prévu huit des dix dernières averses. Elle annonce de la pluie ce matin. Que peut-on en déduire ?',
    '直近 10 回の雨のうち 8 回を予報したアプリ。今朝は雨マークです。どれくらい信じてよいでしょう。',
  ),
  applicationOf: ['probability', 'bayes', 'fitting'],
  lessons: [
    {
      id: 'diary',
      title: t('Keep a weather diary', 'Tenir un journal météo', '天気を記録する'),
      references: ['N'],
      expression: 'N[10/100]',
      steps: [
        {
          heading: t('One tile per morning', 'Une case par matinée', '一マスに朝一日分'),
          body: t(
            'Imagine keeping a diary of your walk to school for 100 mornings. Draw a drop on every morning when you got wet. In this made-up town there are ten drops.',
            'Imaginez noter le temps pendant le trajet vers l’école pendant 100 matins. Dessinez une goutte chaque fois qu’il pleut. Dans cette ville imaginaire on compte dix gouttes.',
            '学校に行く朝の天気を 100 日記録したとします。雨の日にしずくを描きます。この架空の町ではしずくが 10 個になりました。',
          ),
          animated: true,
        },
        {
          heading: t('Look at the wet mornings', 'Regarder les matins de pluie', '雨の朝に注目する'),
          body: t(
            'Check what the app said on each wet day. Put a gold border around an alert. Eight drops get a border, and two showers came as a surprise.',
            'Relevez la prévision de chaque jour de pluie. Encadrez en or les alertes. Huit gouttes ont un cadre, deux averses ont surpris tout le monde.',
            '雨の日にアプリの予報を見直し、雨マークの日に金色の枠を付けます。しずくのうち 8 個に枠が付き、2 回は予想外の雨でした。',
          ),
          formula: '8/10=80\\%',
        },
        {
          heading: t('Bring back the dry days', 'Retrouver les jours secs', '晴れの日も戻す'),
          body: t(
            'There were also 90 dry walks. The app sent alerts on 18 of them. These empty gold squares are easy to miss if you only check the forecast after it rains.',
            'Il y a aussi eu 90 trajets au sec. L’appli a envoyé 18 alertes ces jours-là. On oublie ces cadres vides si l’on vérifie seulement après la pluie.',
            '雨の降らなかった朝も 90 日あり、そのうち 18 日に雨マークが出ました。雨の後にだけ予報を確認すると、空の金色の枠を見落とします。',
          ),
          formula: '18/90=20\\%',
        },
      ],
    },
    {
      id: 'alert',
      title: t('Read today’s alert', 'Lire l’alerte du jour', '今朝の雨マークを読む'),
      references: ['N', 'Numerator', 'Denominator'],
      expression: '{8+18,8/(8+18),N[8/26]}',
      steps: [
        {
          heading: t('Keep only matching mornings', 'Garder les matins comparables', '同じ予報の日だけ集める'),
          body: t(
            'You have an alert today. Pull all the gold tiles out of the diary, including the dry ones. These are the mornings with the same information you have now. Count eight gold tiles with a drop and eighteen without. That gives us 26 mornings to compare.',
            'L’appli vous alerte aujourd’hui. Sortez toutes les cases dorées du journal, même les vides. C’est sur ces matins-là que vous aviez la même information qu’aujourd’hui. On compte huit cases dorées avec une goutte et dix-huit sans goutte. On a donc 26 matins à comparer.',
            '今朝は雨マーク。空の枠も含め、金色の枠を全て取り出します。今と同じ情報を持っていた朝が集まりました。金色の枠で、しずくがあるのは 8 日、ないのは 18 日。合わせて 26 日を比べます。',
          ),
          formula: '8+18=26',
          animated: true,
        },
        {
          heading: t('Count the drops inside', 'Compter les gouttes dedans', '枠の中のしずくを数える'),
          body: t(
            'Only eight of the 26 alerts came with rain. In this diary, a little under one in three alerts was followed by a wet walk.',
            'Huit des 26 alertes ont été suivies de pluie. Dans le journal, cela représente un peu moins d’un trajet sous la pluie pour trois alertes.',
            '26 回の雨マークのうち、実際に降ったのは 8 回。この記録では雨マークの出た朝の 3 回に 1 回弱です。',
          ),
          formula: '\\frac8{26}=\\frac4{13}\\approx31\\%',
        },
        {
          heading: t('Same eight, different question', 'Les mêmes huit, deux questions', '同じ 8 日でも問いが違う'),
          body: t(
            'The app caught 8 out of 10 showers. Rain followed 8 out of 26 alerts. The top count stayed the same. The bottom count changed because you already know there is an alert.',
            'L’appli a prévu 8 averses sur 10. Il a plu après 8 alertes sur 26. Le nombre du haut est le même. Celui du bas change car on sait déjà qu’il y a une alerte.',
            '雨の 10 日中、予報できたのは 8 日。雨予報の 26 日中、降ったのは 8 日。今朝は雨マークと分かっているので、分子は同じでも分母が変わります。',
          ),
          formula: '\\frac8{10}\\ne\\frac8{26}',
        },
      ],
    },
    {
      id: 'choice',
      title: t(
        'How much do wet shoes bother you?',
        'Quel prix pour des chaussures mouillées ?',
        '靴がぬれたらどれくらい困る？',
      ),
      references: ['N'],
      expression: '{26*1,8*4,8*2,N[8/26]}',
      steps: [
        {
          heading: t('Set your own price', 'Choisir son propre coût', '自分の物差しを決める'),
          body: t(
            'Is a roughly one-in-three chance of rain enough to carry an umbrella? Suppose lugging an umbrella around is one nuisance point. A walk in wet shoes costs four. Assume the umbrella keeps you dry. Compare both plans over the same 26 alerts.',
            'Un risque de pluie d’environ une chance sur trois suffit-il pour prendre un parapluie ? Porter le parapluie vaut un point de gêne. Marcher avec des chaussures mouillées en vaut quatre. Supposons que le parapluie vous garde au sec. Comparons les choix sur les 26 alertes.',
            '雨の確率がおよそ 3 分の 1 なら、傘を持っていきますか。傘を持つ手間を 1 点、ぬれた靴で歩く不便を 4 点とし、傘があればぬれないとします。同じ 26 回の雨予報で二つの選択を比べます。',
          ),
        },
        {
          heading: t('Count the cost of both choices', 'Comparer les deux coûts', '二つの負担を比べる'),
          body: t(
            'Packing on all 26 alerts costs 26 points. Leaving the umbrella at home costs four points on each of eight wet walks. That makes 32. With these preferences, pack it.',
            'Prendre le parapluie aux 26 alertes coûte 26 points. Le laisser coûte quatre points à chacun des huit trajets sous la pluie, soit 32. Ici, mieux vaut le prendre.',
            '予報のたびに傘を持つと 26 点。置いていくと雨の 8 日に 4 点ずつで 32 点。この人には傘を持つほうが楽です。',
          ),
          formula: '26<8\\times4',
          animated: true,
        },
        {
          heading: t('What if you wear boots?', 'Et avec des bottes ?', '長靴の日なら？'),
          body: t(
            'With boots, a wet walk might cost only two points. Now leaving the umbrella costs 16 points and wins. The forecast stayed the same. A good decision uses both the odds and what matters to you.',
            'Avec des bottes, une averse ne coûte peut-être que deux points. Laisser le parapluie ne coûte plus que 16 points et devient préférable. La prévision est identique. La décision dépend aussi de vos priorités.',
            '長靴なら雨の日の負担が 2 点に下がるかもしれません。傘なしなら 16 点で、今度はこちらが楽です。予報は同じでも、確率と自分が大切にするものの両方で選択が変わります。',
          ),
          formula: '8\\times2<26',
        },
      ],
    },
  ],
} satisfies Course
