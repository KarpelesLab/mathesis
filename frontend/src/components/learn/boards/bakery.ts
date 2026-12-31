import { text as t, type Course } from '../../../courseTypes'
export default {
  id: 'bakery',
  title: t('What should the bakery bake?', 'Que doit préparer la boulangerie ?', 'パン屋さんは何を焼く？'),
  subtitle: t(
    'A tray of rolls earns more. Why would baking some buns as well bring in more money?',
    'Une plaque de petits pains rapporte plus. Alors pourquoi ajouter des brioches ?',
    'ひと皿の利益が多いのは丸パン。それでも菓子パンも焼くほうが得なのはなぜ？',
  ),
  applicationOf: ['algebra', 'optimization'],
  lessons: [
    {
      id: 'orders',
      title: t('Two recipes, one oven', 'Deux recettes, un four', '二つのレシピ、一つのオーブン'),
      references: ['Quotient'],
      expression: '{Quotient[120,20],Quotient[12,2]}',
      steps: [
        {
          heading: t('The morning shift', 'Le four du matin', '朝の仕込み'),
          body: t(
            'Imagine a bakery with twelve scoops of flour and two hours of oven time. The oven holds just one tray. Preparation takes no oven time and a café will buy every tray. What should go in?',
            'Une boulangerie a douze mesures de farine et deux heures de cuisson. Le four prend une seule plaque. La préparation se fait hors du four et un café achètera tout. Que cuire ?',
            '小麦粉は 12 杯分、焼ける時間は 2 時間。オーブンには一度に天板 1 枚が入ります。仕込み中もオーブンは使え、何を焼いても喫茶店が買ってくれます。何を焼きましょう？',
          ),
        },
        {
          heading: t('Six trays of rolls', 'Six plaques de petits pains', '丸パンを 6 枚'),
          body: t(
            'Rolls use one scoop per tray and bake for twenty minutes. Six trays fill the morning. After costs each tray earns €3, so we make €18. Half our flour goes unused.',
            'Une plaque de petits pains utilise une mesure et cuit vingt minutes. Six plaques occupent la matinée. À 3 € de marge par plaque, on gagne 18 €. Il reste la moitié de la farine.',
            '丸パンは天板 1 枚に粉 1 杯分、焼き時間は 20 分。6 枚で午前の時間を使い切ります。費用を引いた利益は 1 枚 3 ユーロ、合計 18 ユーロ。粉は半分残ります。',
          ),
          formula: '6\\times20=120,\\qquad6\\times3=18',
          animated: true,
        },
        {
          heading: t('Try only buns', 'Essayer les brioches seules', '菓子パンだけなら'),
          body: t(
            'Buns earn €2 per tray. They take just ten minutes but use two scoops per tray. Six trays use every scoop and earn €12. The oven still has an hour free. Could mixing the recipes put both the oven and the flour to better use?',
            'Une plaque de brioches rapporte 2 €. Elle cuit en dix minutes mais demande deux mesures de farine. Six plaques épuisent la farine et rapportent 12 €. Il reste une heure de four. Peut-on mieux utiliser le four et la farine en combinant les recettes ?',
            '菓子パンは 1 枚で 2 ユーロの利益です。焼くのは 10 分ですが、粉を 2 杯使います。6 枚で粉を使い切り、利益は 12 ユーロ。オーブンはあと 1 時間使えます。2 種類を組み合わせると、オーブンも粉ももっとよく使えるでしょうか。',
          ),
          formula: '6\\times2=12',
        },
      ],
    },
    {
      id: 'swap',
      title: t('Trade one tray for two', 'Échanger une plaque contre deux', '一枚を二枚に替える'),
      references: ['Quotient'],
      expression: '{Quotient[120-5*20,10],5*20+2*10,5+2*2,5*3+2*2}',
      steps: [
        {
          heading: t('Give up one tray', 'Retirer une plaque', '一枚減らしてみる'),
          body: t(
            'Return to six trays of rolls. Remove the last tray. That frees twenty minutes and leaves seven scoops available. The remaining five trays earn €15.',
            'Reprenons les six plaques de petits pains. Retirons la dernière. On libère vingt minutes et il reste sept mesures. Les cinq plaques restantes rapportent 15 €.',
            '丸パン 6 枚に戻り、最後の 1 枚を外します。20 分が空き、粉は 7 杯分使えます。残った 5 枚の利益は 15 ユーロです。',
          ),
        },
        {
          heading: t('Fill the gap', 'Combler le vide', '空き時間を使う'),
          body: t(
            'Two trays of buns fit exactly into the gap. They cost four scoops and bring in €4. We gave up €3 to gain €4, a net improvement of one euro.',
            'Deux plaques de brioches occupent exactement le temps libre. Elles prennent quatre mesures et rapportent 4 €. On a cédé 3 € pour gagner 4 €, soit un euro de plus.',
            '空いた時間に菓子パンが 2 枚ちょうど入ります。粉は 4 杯分、利益は 4 ユーロ。3 ユーロを手放して 4 ユーロを得るので、1 ユーロ増えます。',
          ),
          formula: '15+4=19',
          animated: true,
        },
        {
          heading: t('Repeat once', 'Recommencer une fois', 'もう一度替える'),
          body: t(
            'One more exchange leaves four trays of each kind. Count the flour and the minutes. Both run out together. Profit reaches €20. Could a different mixture still do better?',
            'Un autre échange donne quatre plaques de chaque sorte. Comptons la farine et les minutes. On épuise les deux à la fois. Le bénéfice atteint 20 €. Un autre mélange ferait-il mieux ?',
            'もう一度替えると、丸パンと菓子パンが 4 枚ずつ。粉も時間もちょうど使い切り、利益は 20 ユーロです。別の組み合わせでもっと増やせるでしょうか。',
          ),
          formula: '4+2\\times4=12,\\quad4\\times20+4\\times10=120',
        },
      ],
    },
    {
      id: 'proof',
      title: t('Check every possible menu', 'Vérifier tous les menus', '全ての組み合わせを調べる'),
      references: ['SimplexMaximize'],
      expression: 'SimplexMaximize[{3,2},{{1,2},{2,1}},{12,12}]',
      steps: [
        {
          heading: t('A dot is a menu', 'Un point par menu', '一つの点が一つの計画'),
          body: t(
            'One step right means one more tray of rolls. One step up adds a tray of buns. The dot four across and four up is our €20 plan. Count only whole trays.',
            'Un pas à droite ajoute une plaque de petits pains. Un pas en haut ajoute une plaque de brioches. Quatre pas dans chaque direction donnent notre plan à 20 €. Gardons des plaques entières.',
            '右へ一歩で丸パンを 1 枚、上へ一歩で菓子パンを 1 枚増やします。右へ 4、上へ 4 が利益 20 ユーロの計画。天板は丸ごと数えます。',
          ),
        },
        {
          heading: t('Cross out impossible orders', 'Barrer les commandes impossibles', '無理な計画を消す'),
          body: t(
            'First remove orders that need more than twelve scoops. Then remove those that need more than twelve ten-minute oven slots. Every plan the bakery can actually bake is still lit.',
            'Écartons les commandes dépassant douze mesures, puis celles dépassant douze créneaux de dix minutes. Tous les menus réalisables sont encore allumés.',
            '粉を 12 杯分より多く使う計画を消し、次に 10 分の枠を 12 個より多く使う計画も消します。作れる計画は全て明るく残ります。',
          ),
          note: t(
            'Call the tray counts x for rolls and y for buns. A roll tray takes two oven slots, a bun tray one. That is where 2x + y comes from. The sign ≤ means “at most”.',
            'On note x le nombre de plaques de petits pains et y celui de brioches. Une plaque de petits pains occupe deux créneaux de cuisson, une de brioches un seul. D’où 2x + y. Le signe ≤ signifie « au plus ».',
            '丸パンの枚数を x、菓子パンの枚数を y とします。オーブンを使う時間は丸パンなら 2 枠、菓子パンなら 1 枠なので合計 2x + y 枠。記号 ≤ は「以下」です。',
          ),
          formula: 'x+2y\\le12,\\qquad2x+y\\le12',
        },
        {
          heading: t('The last light', 'La dernière lumière', '最後に残る光'),
          body: t(
            'Each tray of rolls contributes €3 and each tray of buns €2, so a dot earns 3x + 2y euros. Raise the profit target. Every dot below the line earns too little. At €20 only our four-and-four order remains. No lit dot reaches €21. Choosing the best mix under limits is called optimization.',
            'Chaque plaque de petits pains rapporte 3 € et chaque plaque de brioches 2 €. Un point rapporte donc 3x + 2y euros. Augmentons le bénéfice visé. Les points sous la droite rapportent trop peu. À 20 €, seul le menu quatre et quatre reste. Aucun point allumé n’atteint 21 €. Choisir le meilleur mélange sous contraintes, c’est optimiser.',
            '丸パン 1 枚で 3 ユーロ、菓子パン 1 枚で 2 ユーロなので、各点の利益は 3x + 2y ユーロです。目標利益を上げます。線より下の点は目標に届きません。20 ユーロで残るのは 4 枚ずつの計画だけ。21 ユーロに届く点はありません。制限の中で一番よい組み合わせを選ぶことを最適化といいます。',
          ),
          formula: '3x+2y=20',
          animated: true,
        },
      ],
    },
  ],
} satisfies Course
