import { text as t, type Course } from '../../../courseTypes'
export default {
  id: 'cancellation',
  title: t('Where did the change go?', 'Où est passée la différence ?', '差はどこへ消えた？'),
  subtitle: t(
    'Follow a small measurement as it slips between the ticks of a ruler.',
    'Suivez une petite mesure qui se glisse entre les graduations d’une règle.',
    '目盛りの間に埋もれる小さな変化を追います。',
  ),
  lessons: [
    {
      id: 'ruler',
      title: t('A ruler with too few marks', 'Une règle trop grossière', '粗すぎる目盛り'),
      references: ['RealFunction'],
      expression: '{RealFunction["exp",{10^-48},64]-1,RealFunction["expm1",{10^-48},64]}',
      steps: [
        {
          heading: t('One part in a thousand', 'Une part sur mille', '千分の一'),
          body: t(
            'Two rods measure 1 metre and 1.001 metres. Their ends look level. Zoom in and the extra millimetre comes into view.',
            'Deux tiges mesurent 1 m et 1,001 m. Leurs extrémités semblent alignées. Un zoom révèle le millimètre de plus.',
            '1メートルと1.001メートルの棒。先端はそろって見えますが、拡大すると1ミリの差があります。',
          ),
        },
        {
          heading: t('Measure to the nearest centimetre', 'Arrondir au centimètre', 'センチ単位に丸める'),
          body: t(
            'Write down the two lengths first. Both readings say 1.00. Subtract them and no amount of magnification can recover the lost information.',
            'Notez d’abord les longueurs. Les deux mesures donnent 1,00. Après soustraction, aucun zoom ne peut récupérer l’information perdue.',
            '先に長さを記録すると両方1.00です。引き算した後でいくら拡大しても、失った情報は戻りません。',
          ),
          formula: '1.00-1.00=0',
        },
        {
          heading: t('Measure the gap directly', 'Mesurer directement l’écart', '隙間を直接測る'),
          body: t(
            'A gauge resting on the shorter tip measures only the change. The expm1 operation does this for exponential growth. At 64 bits, subtracting one after rounding exp loses our tiny example completely.',
            'Une jauge sur la pointe la plus courte ne mesure que le gain. expm1 le fait pour la croissance exponentielle. À 64 bits, ôter un après avoir arrondi exp efface ici tout le gain.',
            '短い方の先に測定器を置けば差だけを測れます。指数成長でこれを行うのが expm1 です。64ビットで exp を丸めてから1を引くと、この微小な差は消えます。',
          ),
          formula: 'e^x-1\\approx x',
        },
      ],
    },
    {
      id: 'residual',
      title: t('Zoom in again', 'Agrandir encore', 'もう一段拡大する'),
      references: ['RealFunction'],
      expression: '{RealFunction["log1p",{1/100}],RealFunction["log1pmx",{1/100}]}',
      steps: [
        {
          heading: t('A small deposit', 'Un petit dépôt', '少しの入金'),
          body: t(
            'Add one percent to a balance of one. The logarithm of the new balance is almost 0.01. Give log1p only the increase and it keeps track of tiny deposits.',
            'Ajoutez un pour cent à un solde de un. Le logarithme du nouveau solde vaut presque 0,01. Donnez à log1p la seule hausse pour conserver les petits dépôts.',
            '残高1に1%足すと新しい残高の対数は約0.01です。log1p に増分だけ渡すと小さな変化を保てます。',
          ),
          formula: '\\ln(1+x)\\approx x',
        },
        {
          heading: t('Two lines part company', 'Deux lignes se séparent', '2本の線が離れる'),
          body: t(
            'The tangent rises at a steady rate. The logarithm bends below it. Subtract the tangent to isolate the first hint of curvature.',
            'La tangente monte à vitesse constante. Le logarithme s’incurve en dessous. Soustrayez la tangente pour isoler la courbure.',
            '接線は一定の割合で上がります。対数はその下へ曲がります。接線を引いて曲がり始めを取り出します。',
          ),
          formula: '\\ln(1+x)-x\\approx -x^2/2',
        },
        {
          heading: t('A quadratic gap', 'Un écart quadratique', '二乗に比例する差'),
          body: t(
            'Double a small deposit. The gap grows almost fourfold. The operation log1pmx follows that gap directly. At 0.01 it gives about −0.00004967.',
            'Doublez un petit dépôt. L’écart est presque quadruplé. log1pmx suit directement cet écart. Pour 0,01 on trouve environ −0,00004967.',
            '小さな入金を2倍にすると差はほぼ4倍です。log1pmx は差を直接求め、0.01なら約−0.00004967です。',
          ),
          animated: true,
        },
      ],
    },
    {
      id: 'logs',
      title: t('When both numbers are huge', 'Deux nombres immenses', 'どちらも巨大なとき'),
      references: ['RealFunction'],
      expression: '{RealFunction["logaddexp",{1000,999}],RealFunction["log1mexp",{-1}]}',
      steps: [
        {
          heading: t('Two towers', 'Deux tours', '2本の塔'),
          body: t(
            'Two populations have log sizes 1000 and 999. Their actual sizes are exponentials. The smaller is about 37 percent of the larger.',
            'Deux populations ont des tailles logarithmiques de 1000 et 999. Les tailles réelles sont des exponentielles. La petite vaut environ 37 % de la grande.',
            '対数で表した規模が1000と999の集団です。元の数は指数関数で、小さい方は大きい方の約37%です。',
          ),
        },
        {
          heading: t('Change units first', 'Changer d’unité', 'まず単位を変える'),
          body: t(
            'Count in units of the larger tower. Addition now means one plus a modest fraction. Restore the scale by adding 1000 after taking the log. This is logaddexp.',
            'Prenez la grande tour comme unité. Ajoutez une fraction à un. Après le logarithme, rajoutez 1000 pour rétablir l’échelle. C’est logaddexp.',
            '大きい塔を単位にすると和は1に小さな比を足した値です。対数を取ってから1000を戻します。これが logaddexp です。',
          ),
          formula: '\\ln(e^{1000}+e^{999})=1000+\\ln(1+e^{-1})',
        },
        {
          heading: t('What remains?', 'Que reste-t-il ?', '残りは？'),
          body: t(
            'For a difference, remove the shorter tower from the taller. The log of the remaining fraction is log1mexp(−1), about −0.459. Add 1000 to obtain the log of the difference.',
            'Retirez la petite tour de la grande. Le logarithme de la fraction restante vaut log1mexp(−1), environ −0,459. Ajoutez 1000 pour le logarithme de la différence.',
            '小さい塔を引くと、残る割合の対数は log1mexp(−1) で約−0.459です。1000を足すと差の対数になります。',
          ),
          formula: '\\ln(e^{1000}-e^{999})=1000+\\ln(1-e^{-1})',
        },
      ],
    },
  ],
} satisfies Course
