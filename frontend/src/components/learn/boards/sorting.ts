import { text as t, type Course } from '../../../courseTypes'

export default {
  id: 'sorting',
  title: t('Which belt takes my parcel?', 'Quel tapis pour mon colis ?', '荷物はどのベルトに乗る？'),
  subtitle: t(
    'At a sorting depot, why can boxes 5 and 13 ride in the same basket until the last switch?',
    'Au centre de tri, pourquoi les colis 5 et 13 peuvent-ils rester dans le même bac jusqu’au dernier aiguillage ?',
    'なぜ 5 番と 13 番の荷物は、仕分けセンターの最後の分岐まで同じかごで運べるのでしょう。',
  ),
  applicationOf: ['numbers', 'integers', 'padic'],
  lessons: [
    {
      id: 'belts',
      title: t('A fork in the belt', 'Deux tapis, un choix', 'ベルトの分かれ道'),
      references: ['Mod', 'EvenQ', 'OddQ'],
      expression: '{Mod[5,2],Mod[6,2],Mod[7,2],Mod[13,2]}',
      steps: [
        {
          heading: t('Follow box 5', 'Suivons le colis 5', '5 番の荷物を追う'),
          body: t(
            'Imagine a depot with sixteen delivery stops numbered 0 through 15. Each box carries its stop number. At the first fork a scanner pairs up dots for that number. Five dots make two pairs with one left over. A spare dot sends the box right, onto belt 1.',
            'Imaginons un centre de tri qui dessert seize arrêts numérotés de 0 à 15. Chaque colis porte le numéro de son arrêt. Au premier aiguillage, le lecteur regroupe autant de points par deux. Pour le 5, il reste un point seul après deux paires. Il envoie le colis à droite sur le tapis 1.',
            '0 番から 15 番までの 16 か所に配達する仕分けセンターを想像しましょう。箱の番号が届け先です。最初の分かれ道で、読み取り機は番号と同じ数の点を 2 個ずつ組にします。5 個なら 2 組と余りが 1 個。余りがあるので右のベルト 1 に送ります。',
          ),
          formula: '5=2+2+1',
          animated: true,
        },
        {
          heading: t('Six leaves nothing over', 'Six ne laisse aucun reste', '6 個なら余らない'),
          body: t(
            'The next box is for stop 6. Six dots make three complete pairs. Zero dots remain, so the switch sends it left onto belt 0. Every number leaves either zero or one dot. That is why a single switch with two exits is enough.',
            'Le colis suivant va au 6. Six points forment trois paires complètes. Il reste zéro point, donc le colis part à gauche sur le tapis 0. Il reste toujours zéro ou un point. Deux sorties suffisent donc à cet aiguillage.',
            '次の届け先は 6 番。点が 6 個なら 3 組できて、余りは 0 個です。左のベルト 0 に進みます。どの番号でも余りは 0 か 1 なので、出口は二つで十分です。',
          ),
          formula: '6=2+2+2+0',
          animated: true,
        },
        {
          heading: t('One rule for every parcel', 'Une règle pour tous les colis', 'どの荷物にも同じ規則'),
          body: t(
            'Watch 7 and 13 join 5. Adding a whole pair keeps the spare dot. This leftover is called the remainder. In the notebook Mod[13,2] asks how many dots remain after forming pairs from thirteen. The scanner can make the choice from the number alone.',
            'Le 7 et le 13 rejoignent le 5. Ajouter une paire entière conserve le point isolé. C’est le reste de la division. Dans le carnet, Mod[13,2] demande le nombre de points qui restent après avoir formé des paires avec treize points. Le numéro suffit au lecteur pour faire son choix.',
            '7 番と 13 番は 5 番と同じ方向です。点を 2 個増やしても、余った 1 個はそのまま。この残りを割り算の余りと呼びます。ノートで Mod[13,2] と書くと、13 個を 2 個ずつ組にした余りが分かります。読み取り機は番号だけで行き先を決められます。',
          ),
          formula: '5=2\\times 2+1,\\quad 13=2\\times 6+1',
          animated: true,
        },
      ],
    },
    {
      id: 'label',
      title: t('Four turns on one label', 'Quatre choix sur une étiquette', 'ラベルに四つの進路を書く'),
      references: ['Quotient', 'Mod', 'BaseForm'],
      expression: '{Quotient[13,2],Mod[13,2],Quotient[6,2],Mod[6,2],BaseForm[13,2]}',
      steps: [
        {
          heading: t('Keep the pairs too', 'Garder aussi les paires', '組の数も使う'),
          body: t(
            'Box 13 still shares a belt with 5 and 7. To separate them, install another switch on each outgoing belt. Pass the number of complete pairs to the next switch. Thirteen gives six pairs and a spare dot, so turn right. Six gives three pairs and no spare, so turn left.',
            'Le 13 partage encore un tapis avec le 5 et le 7. Pour les séparer, plaçons un autre aiguillage sur chaque tapis de sortie. Transmettons le nombre de paires complètes à l’aiguillage suivant. Treize donne six paires et un point seul, donc à droite. Six donne trois paires sans reste, donc à gauche.',
            '13 番はまだ 5 番、7 番と同じベルトです。さらに分けるため各ベルトに分岐をもう一つ設け、できた組の数を引き継ぎます。13 個は 6 組と余り 1 個で右。次は 6 個が 3 組で余り 0 個なので左です。',
          ),
          formula: '13=2\\times6+1,\\quad 6=2\\times3+0',
          animated: true,
        },
        {
          heading: t('All the way to the van', 'Jusqu’à la camionnette', '配達車までの進路'),
          body: t(
            'The next switch receives three. That makes one pair and a spare, so turn right. Finally one dot alone makes zero pairs and a spare. Turn right again. Each switch doubles the possible destinations. After four turns there are sixteen loading bays, one per stop.',
            'L’aiguillage suivant reçoit trois. Cela donne une paire et un point seul, donc à droite. Enfin un point seul donne zéro paire et un reste de un. Encore à droite. Chaque étape double le nombre de destinations possibles. Après quatre choix, on atteint seize quais, un par arrêt.',
            '次は 3 個です。1 組と余り 1 個で右。最後の 1 個は 0 組と余り 1 個なので、また右です。分岐するたびに行き先の数は 2 倍になります。4 回で 16 か所の積み込み口ができ、各届け先に一つずつ割り当てられます。',
          ),
          formula: '2\\times2\\times2\\times2=16',
          animated: true,
        },
        {
          heading: t('Print the turns in reverse', 'Imprimer les choix à l’envers', '進路を逆順に印刷する'),
          body: t(
            'The scanner can print all four turns in advance. Put the first turn at the right edge of the label, then each new turn one place to the left. This writes thirteen as 1101 in binary, a way of counting with just 0 and 1. Each switch reads and removes the rightmost digit.',
            'Le lecteur peut imprimer les quatre choix à l’avance. Plaçons le premier tout à droite de l’étiquette, puis chaque nouveau choix une place plus à gauche. On écrit ainsi treize sous la forme 1101 en binaire, une façon de compter avec 0 et 1. Chaque aiguillage lit et retire le chiffre de droite.',
            '進路を先にラベルに印刷できます。最初の進路を右端に置き、次の進路を一つずつ左に並べます。こうして 13 は 1101 と書けます。0 と 1 だけで数を表す二進法です。分岐ごとに一番右の数字を読んで取り除きます。',
          ),
          note: t(
            'A pair of pairs counts four dots. A pair of those groups counts eight. That gives the label its place values, from 1 on the right to 8 on the left.',
            'Une paire de paires vaut quatre points. Deux de ces groupes en valent huit. On lit donc les valeurs 1, 2, 4 et 8 en partant de la droite.',
            'ペアを二つ集めると点は 4 個。その組を二つ集めると 8 個です。だからラベルの各桁は右から順に 1、2、4、8 を表します。',
          ),
          formula: '13=1\\times8+1\\times4+0\\times2+1',
          animated: true,
        },
      ],
    },
    {
      id: 'reroute',
      title: t('A last-minute change', 'Un changement de dernière minute', '届け先が急に変わったら'),
      references: ['Mod', 'PadicAbs'],
      expression: '{Mod[5,8],Mod[13,8],PadicAbs[13-6,2],PadicAbs[13-7,2],PadicAbs[13-5,2]}',
      steps: [
        {
          heading: t(
            'Which boxes can travel together?',
            'Quels colis restent ensemble ?',
            'どこまで一緒に運べる？',
          ),
          body: t(
            'Read each row in travel order, starting with the first switch. Compare the routes with box 13. Box 6 splits away immediately. Box 7 shares the first turn. Box 5 stays beside 13 for three turns. We can keep 5 and 13 in one basket until the last switch.',
            'Lisons chaque ligne dans l’ordre du trajet, en commençant par le premier aiguillage. Comparons les parcours à celui du 13. Le 6 se sépare immédiatement. Le 7 partage le premier choix. Le 5 reste avec le 13 pendant trois choix. On peut mettre le 5 et le 13 dans le même bac jusqu’au dernier aiguillage.',
            '各行を最初の分岐から進む順に読み、13 番の進路と比べます。6 番は最初から別々。7 番は最初の 1 回が同じ。5 番は 3 回続けて 13 番と同じです。5 番と 13 番は最後の分岐まで同じかごで運べます。',
          ),
          animated: true,
        },
        {
          heading: t('A distance for sorting', 'Une distance pour le tri', '仕分けに向いた距離'),
          body: t(
            'Start with a distance of one. Halve it for every shared turn before the first split. Three shared turns bring us to one eighth. This is the 2-adic distance. The difference between 13 and 5 is 8, which can be halved exactly three times before reaching an odd number.',
            'Partons d’une distance de un. Divisons-la par deux à chaque choix commun avant la première séparation. Trois choix communs donnent un huitième. C’est la distance 2-adique. L’écart entre 13 et 5 vaut 8. On peut le diviser exactement trois fois par deux avant d’obtenir un nombre impair.',
            '距離を 1 から始め、初めて分かれるまでに同じ方向へ進むたびに半分にします。3 回同じなら 8 分の 1。これを 2 進距離と呼びます。13 と 5 の差は 8 で、奇数になるまでちょうど 3 回、2 で割り切れます。',
          ),
          formula: '1\\ \\to\\ \\frac12\\ \\to\\ \\frac14\\ \\to\\ \\frac18',
          note: t(
            'Three matching turns mean matching last three binary digits. Both 5 and 13 leave remainder 5 when divided by 8.',
            'Trois choix communs signifient trois derniers chiffres binaires identiques. La division par 8 de 5 et de 13 laisse le même reste, 5.',
            '最初の 3 回が同じなら、二進法で書いた末尾の 3 桁が一致します。5 も 13 も 8 で割ると余りは 5 です。',
          ),
        },
        {
          heading: t('Change just the last turn', 'Changer seulement le dernier choix', '最後の進路だけを直す'),
          body: t(
            'The customer changes the destination from 13 to 5 just before loading. Write 5 as 0101 so the label has four digits. It ends in 101, exactly like 1101. Keep the first three decisions and switch the last one to the left. The parcel can go straight to bay 5 without another trip through the depot.',
            'Juste avant le chargement, la destination passe du 13 au 5. Écrivons 5 sous la forme 0101 pour remplir les quatre cases. L’étiquette finit par 101, comme 1101. Gardons les trois premiers choix et prenons à gauche au dernier aiguillage. Le colis rejoint le quai 5 sans repasser par tout le centre.',
            '積み込み直前に、お客さんが届け先を 13 番から 5 番に変更しました。5 を 4 桁にそろえると 0101。1101 と同じく末尾は 101 です。最初の 3 回はそのままに、最後だけ左に切り替えます。最初から仕分けをやり直さずに 5 番の積み込み口へ運べます。',
          ),
          formula: '(1101)_2=13,\\qquad(0101)_2=5',
          animated: true,
        },
      ],
    },
  ],
} satisfies Course
