# FileSure search accuracy audit

{"cases":462,"companies":40,"positive":450,"top1":444,"top3":450,"passed":462,"failed":0,"negativePassed":12}

Ranks are 1-based by CIN. — = absent. Each positive must meet its rank limit and match the same position in the six autocomplete suggestions. Negative cases require no matches in either mode. Top-k excludes negatives. Cases are synthetic query variants of supplied rows, not user traffic.

|Type|Query|Expected|Actual first|Rank|Preview rank|Limit|Result|
|---|---|---|---|---:|---:|---:|---|
exact|"Bluepeak Infra India Limited"|Bluepeak Infra India Limited (U26441RJ1988PLC100137)|Bluepeak Infra India Limited (U26441RJ1988PLC100137)|1|1|1|Pass
CIN|"u26441rj1988plc100137"|Bluepeak Infra India Limited (U26441RJ1988PLC100137)|Bluepeak Infra India Limited (U26441RJ1988PLC100137)|1|1|1|Pass
abbreviation|"bluepeak infra india ltd."|Bluepeak Infra India Limited (U26441RJ1988PLC100137)|Bluepeak Infra India Limited (U26441RJ1988PLC100137)|1|1|1|Pass
punctuation|"  Bluepeak ,   Infra ,   India ,   Limited  "|Bluepeak Infra India Limited (U26441RJ1988PLC100137)|Bluepeak Infra India Limited (U26441RJ1988PLC100137)|1|1|1|Pass
prefix|"Bluepeak Infra India Lim"|Bluepeak Infra India Limited (U26441RJ1988PLC100137)|Bluepeak Infra India Limited (U26441RJ1988PLC100137)|1|1|1|Pass
miss|"Blepeak Infra India Limited"|Bluepeak Infra India Limited (U26441RJ1988PLC100137)|Bluepeak Infra India Limited (U26441RJ1988PLC100137)|1|1|1|Pass
miss|"Bluepeak Inra India Limited"|Bluepeak Infra India Limited (U26441RJ1988PLC100137)|Bluepeak Infra India Limited (U26441RJ1988PLC100137)|1|1|1|Pass
extra|"Bluuepeak Infra India Limited"|Bluepeak Infra India Limited (U26441RJ1988PLC100137)|Bluepeak Infra India Limited (U26441RJ1988PLC100137)|1|1|1|Pass
extra|"Bluepeak Inffra India Limited"|Bluepeak Infra India Limited (U26441RJ1988PLC100137)|Bluepeak Infra India Limited (U26441RJ1988PLC100137)|1|1|1|Pass
wrong|"Blxepeak Infra India Limited"|Bluepeak Infra India Limited (U26441RJ1988PLC100137)|Bluepeak Infra India Limited (U26441RJ1988PLC100137)|1|1|1|Pass
wrong|"Bluepeak Inxra India Limited"|Bluepeak Infra India Limited (U26441RJ1988PLC100137)|Bluepeak Infra India Limited (U26441RJ1988PLC100137)|1|1|1|Pass
swap|"Bulepeak Infra India Limited"|Bluepeak Infra India Limited (U26441RJ1988PLC100137)|Bluepeak Infra India Limited (U26441RJ1988PLC100137)|1|1|1|Pass
swap|"Bluepeak Ifnra India Limited"|Bluepeak Infra India Limited (U26441RJ1988PLC100137)|Bluepeak Infra India Limited (U26441RJ1988PLC100137)|1|1|1|Pass
multi-word|"Blxepeak Ifnra India Limited"|Bluepeak Infra India Limited (U26441RJ1988PLC100137)|Bluepeak Infra India Limited (U26441RJ1988PLC100137)|1|1|3|Pass
two edits|"Blxepeaz Infra India Limited"|Bluepeak Infra India Limited (U26441RJ1988PLC100137)|Bluepeak Infra India Limited (U26441RJ1988PLC100137)|1|1|3|Pass
exact|"Kaveriya Trading India Private Limited"|Kaveriya Trading India Private Limited (U63583TN2003PTC100274)|Kaveriya Trading India Private Limited (U63583TN2003PTC100274)|1|1|1|Pass
CIN|"u63583tn2003ptc100274"|Kaveriya Trading India Private Limited (U63583TN2003PTC100274)|Kaveriya Trading India Private Limited (U63583TN2003PTC100274)|1|1|1|Pass
abbreviation|"kaveriya trading india pvt. ltd."|Kaveriya Trading India Private Limited (U63583TN2003PTC100274)|Kaveriya Trading India Private Limited (U63583TN2003PTC100274)|1|1|1|Pass
punctuation|"  Kaveriya ,   Trading ,   India ,   Private ,   Limited  "|Kaveriya Trading India Private Limited (U63583TN2003PTC100274)|Kaveriya Trading India Private Limited (U63583TN2003PTC100274)|1|1|1|Pass
prefix|"Kaveriya Trading India Private Lim"|Kaveriya Trading India Private Limited (U63583TN2003PTC100274)|Kaveriya Trading India Private Limited (U63583TN2003PTC100274)|1|1|1|Pass
miss|"Kaeriya Trading India Private Limited"|Kaveriya Trading India Private Limited (U63583TN2003PTC100274)|Kaveriya Trading India Private Limited (U63583TN2003PTC100274)|1|1|1|Pass
miss|"Kaveriya Trding India Private Limited"|Kaveriya Trading India Private Limited (U63583TN2003PTC100274)|Kaveriya Trading India Private Limited (U63583TN2003PTC100274)|1|1|1|Pass
extra|"Kavveriya Trading India Private Limited"|Kaveriya Trading India Private Limited (U63583TN2003PTC100274)|Kaveriya Trading India Private Limited (U63583TN2003PTC100274)|1|1|1|Pass
extra|"Kaveriya Traading India Private Limited"|Kaveriya Trading India Private Limited (U63583TN2003PTC100274)|Kaveriya Trading India Private Limited (U63583TN2003PTC100274)|1|1|1|Pass
wrong|"Kaxeriya Trading India Private Limited"|Kaveriya Trading India Private Limited (U63583TN2003PTC100274)|Kaveriya Trading India Private Limited (U63583TN2003PTC100274)|1|1|1|Pass
wrong|"Kaveriya Trxding India Private Limited"|Kaveriya Trading India Private Limited (U63583TN2003PTC100274)|Kaveriya Trading India Private Limited (U63583TN2003PTC100274)|1|1|1|Pass
swap|"Kvaeriya Trading India Private Limited"|Kaveriya Trading India Private Limited (U63583TN2003PTC100274)|Kaveriya Trading India Private Limited (U63583TN2003PTC100274)|1|1|1|Pass
swap|"Kaveriya Tarding India Private Limited"|Kaveriya Trading India Private Limited (U63583TN2003PTC100274)|Kaveriya Trading India Private Limited (U63583TN2003PTC100274)|1|1|1|Pass
multi-word|"Kaxeriya Tarding India Private Limited"|Kaveriya Trading India Private Limited (U63583TN2003PTC100274)|Kaveriya Trading India Private Limited (U63583TN2003PTC100274)|1|1|3|Pass
two edits|"Kaxeriyz Trading India Private Limited"|Kaveriya Trading India Private Limited (U63583TN2003PTC100274)|Kaveriya Trading India Private Limited (U63583TN2003PTC100274)|1|1|3|Pass
exact|"Sahyadriya Logistics India Private Limited"|Sahyadriya Logistics India Private Limited (U20696TG2013PTC100959)|Sahyadriya Logistics India Private Limited (U20696TG2013PTC100959)|1|1|1|Pass
CIN|"u20696tg2013ptc100959"|Sahyadriya Logistics India Private Limited (U20696TG2013PTC100959)|Sahyadriya Logistics India Private Limited (U20696TG2013PTC100959)|1|1|1|Pass
abbreviation|"sahyadriya logistics india pvt. ltd."|Sahyadriya Logistics India Private Limited (U20696TG2013PTC100959)|Sahyadriya Logistics India Private Limited (U20696TG2013PTC100959)|1|1|1|Pass
punctuation|"  Sahyadriya ,   Logistics ,   India ,   Private ,   Limited  "|Sahyadriya Logistics India Private Limited (U20696TG2013PTC100959)|Sahyadriya Logistics India Private Limited (U20696TG2013PTC100959)|1|1|1|Pass
prefix|"Sahyadriya Logistics India Private Lim"|Sahyadriya Logistics India Private Limited (U20696TG2013PTC100959)|Sahyadriya Logistics India Private Limited (U20696TG2013PTC100959)|1|1|1|Pass
miss|"Sayadriya Logistics India Private Limited"|Sahyadriya Logistics India Private Limited (U20696TG2013PTC100959)|Sahyadriya Logistics India Private Limited (U20696TG2013PTC100959)|1|1|1|Pass
miss|"Sahyadriya Loistics India Private Limited"|Sahyadriya Logistics India Private Limited (U20696TG2013PTC100959)|Sahyadriya Logistics India Private Limited (U20696TG2013PTC100959)|1|1|1|Pass
extra|"Sahhyadriya Logistics India Private Limited"|Sahyadriya Logistics India Private Limited (U20696TG2013PTC100959)|Sahyadriya Logistics India Private Limited (U20696TG2013PTC100959)|1|1|1|Pass
extra|"Sahyadriya Loggistics India Private Limited"|Sahyadriya Logistics India Private Limited (U20696TG2013PTC100959)|Sahyadriya Logistics India Private Limited (U20696TG2013PTC100959)|1|1|1|Pass
wrong|"Saxyadriya Logistics India Private Limited"|Sahyadriya Logistics India Private Limited (U20696TG2013PTC100959)|Sahyadriya Logistics India Private Limited (U20696TG2013PTC100959)|1|1|1|Pass
wrong|"Sahyadriya Loxistics India Private Limited"|Sahyadriya Logistics India Private Limited (U20696TG2013PTC100959)|Sahyadriya Logistics India Private Limited (U20696TG2013PTC100959)|1|1|1|Pass
swap|"Shayadriya Logistics India Private Limited"|Sahyadriya Logistics India Private Limited (U20696TG2013PTC100959)|Sahyadriya Logistics India Private Limited (U20696TG2013PTC100959)|1|1|1|Pass
swap|"Sahyadriya Lgoistics India Private Limited"|Sahyadriya Logistics India Private Limited (U20696TG2013PTC100959)|Sahyadriya Logistics India Private Limited (U20696TG2013PTC100959)|1|1|1|Pass
multi-word|"Saxyadriya Lgoistics India Private Limited"|Sahyadriya Logistics India Private Limited (U20696TG2013PTC100959)|Sahyadriya Logistics India Private Limited (U20696TG2013PTC100959)|1|1|3|Pass
two edits|"Saxyadriyz Logistics India Private Limited"|Sahyadriya Logistics India Private Limited (U20696TG2013PTC100959)|Sahyadriya Logistics India Private Limited (U20696TG2013PTC100959)|1|1|3|Pass
exact|"Bluepeak Chemicals Private Limited"|Bluepeak Chemicals Private Limited (U61825MH1991PTC101233)|Bluepeak Chemicals Private Limited (U61825MH1991PTC101233)|1|1|1|Pass
CIN|"u61825mh1991ptc101233"|Bluepeak Chemicals Private Limited (U61825MH1991PTC101233)|Bluepeak Chemicals Private Limited (U61825MH1991PTC101233)|1|1|1|Pass
abbreviation|"bluepeak chemicals pvt. ltd."|Bluepeak Chemicals Private Limited (U61825MH1991PTC101233)|Bluepeak Chemicals Private Limited (U61825MH1991PTC101233)|1|1|1|Pass
punctuation|"  Bluepeak ,   Chemicals ,   Private ,   Limited  "|Bluepeak Chemicals Private Limited (U61825MH1991PTC101233)|Bluepeak Chemicals Private Limited (U61825MH1991PTC101233)|1|1|1|Pass
prefix|"Bluepeak Chemicals Private Lim"|Bluepeak Chemicals Private Limited (U61825MH1991PTC101233)|Bluepeak Chemicals Private Limited (U61825MH1991PTC101233)|1|1|1|Pass
miss|"Blepeak Chemicals Private Limited"|Bluepeak Chemicals Private Limited (U61825MH1991PTC101233)|Bluepeak Chemicals Private Limited (U61825MH1991PTC101233)|1|1|1|Pass
miss|"Bluepeak Chmicals Private Limited"|Bluepeak Chemicals Private Limited (U61825MH1991PTC101233)|Bluepeak Chemicals Private Limited (U61825MH1991PTC101233)|1|1|1|Pass
extra|"Bluuepeak Chemicals Private Limited"|Bluepeak Chemicals Private Limited (U61825MH1991PTC101233)|Bluepeak Chemicals Private Limited (U61825MH1991PTC101233)|1|1|1|Pass
extra|"Bluepeak Cheemicals Private Limited"|Bluepeak Chemicals Private Limited (U61825MH1991PTC101233)|Bluepeak Chemicals Private Limited (U61825MH1991PTC101233)|1|1|1|Pass
wrong|"Blxepeak Chemicals Private Limited"|Bluepeak Chemicals Private Limited (U61825MH1991PTC101233)|Bluepeak Chemicals Private Limited (U61825MH1991PTC101233)|1|1|1|Pass
wrong|"Bluepeak Chxmicals Private Limited"|Bluepeak Chemicals Private Limited (U61825MH1991PTC101233)|Bluepeak Chemicals Private Limited (U61825MH1991PTC101233)|1|1|1|Pass
swap|"Bulepeak Chemicals Private Limited"|Bluepeak Chemicals Private Limited (U61825MH1991PTC101233)|Bluepeak Chemicals Private Limited (U61825MH1991PTC101233)|1|1|1|Pass
swap|"Bluepeak Cehmicals Private Limited"|Bluepeak Chemicals Private Limited (U61825MH1991PTC101233)|Bluepeak Chemicals Private Limited (U61825MH1991PTC101233)|1|1|1|Pass
multi-word|"Blxepeak Cehmicals Private Limited"|Bluepeak Chemicals Private Limited (U61825MH1991PTC101233)|Bluepeak Chemicals Private Limited (U61825MH1991PTC101233)|1|1|3|Pass
two edits|"Blxepeaz Chemicals Private Limited"|Bluepeak Chemicals Private Limited (U61825MH1991PTC101233)|Bluepeak Chemicals Private Limited (U61825MH1991PTC101233)|1|1|3|Pass
exact|"Zephyrus Logistics Private Limited"|Zephyrus Logistics Private Limited (U43191KA2020PTC101644)|Zephyrus Logistics Private Limited (U43191KA2020PTC101644)|1|1|1|Pass
CIN|"u43191ka2020ptc101644"|Zephyrus Logistics Private Limited (U43191KA2020PTC101644)|Zephyrus Logistics Private Limited (U43191KA2020PTC101644)|1|1|1|Pass
abbreviation|"zephyrus logistics pvt. ltd."|Zephyrus Logistics Private Limited (U43191KA2020PTC101644)|Zephyrus Logistics Private Limited (U43191KA2020PTC101644)|1|1|1|Pass
punctuation|"  Zephyrus ,   Logistics ,   Private ,   Limited  "|Zephyrus Logistics Private Limited (U43191KA2020PTC101644)|Zephyrus Logistics Private Limited (U43191KA2020PTC101644)|1|1|1|Pass
prefix|"Zephyrus Logistics Private Lim"|Zephyrus Logistics Private Limited (U43191KA2020PTC101644)|Zephyrus Logistics Private Limited (U43191KA2020PTC101644)|1|1|1|Pass
miss|"Zehyrus Logistics Private Limited"|Zephyrus Logistics Private Limited (U43191KA2020PTC101644)|Zephyrus Logistics Private Limited (U43191KA2020PTC101644)|1|1|1|Pass
miss|"Zephyrus Loistics Private Limited"|Zephyrus Logistics Private Limited (U43191KA2020PTC101644)|Zephyrus Logistics Private Limited (U43191KA2020PTC101644)|1|1|1|Pass
extra|"Zepphyrus Logistics Private Limited"|Zephyrus Logistics Private Limited (U43191KA2020PTC101644)|Zephyrus Logistics Private Limited (U43191KA2020PTC101644)|1|1|1|Pass
extra|"Zephyrus Loggistics Private Limited"|Zephyrus Logistics Private Limited (U43191KA2020PTC101644)|Zephyrus Logistics Private Limited (U43191KA2020PTC101644)|1|1|1|Pass
wrong|"Zexhyrus Logistics Private Limited"|Zephyrus Logistics Private Limited (U43191KA2020PTC101644)|Zephyrus Logistics Private Limited (U43191KA2020PTC101644)|1|1|1|Pass
wrong|"Zephyrus Loxistics Private Limited"|Zephyrus Logistics Private Limited (U43191KA2020PTC101644)|Zephyrus Logistics Private Limited (U43191KA2020PTC101644)|1|1|1|Pass
swap|"Zpehyrus Logistics Private Limited"|Zephyrus Logistics Private Limited (U43191KA2020PTC101644)|Zephyrus Logistics Private Limited (U43191KA2020PTC101644)|1|1|1|Pass
swap|"Zephyrus Lgoistics Private Limited"|Zephyrus Logistics Private Limited (U43191KA2020PTC101644)|Zephyrus Logistics Private Limited (U43191KA2020PTC101644)|1|1|1|Pass
multi-word|"Zexhyrus Lgoistics Private Limited"|Zephyrus Logistics Private Limited (U43191KA2020PTC101644)|Zephyrus Logistics Private Limited (U43191KA2020PTC101644)|1|1|3|Pass
two edits|"Zexhyruz Logistics Private Limited"|Zephyrus Logistics Private Limited (U43191KA2020PTC101644)|Zephyrus Logistics Private Limited (U43191KA2020PTC101644)|1|1|3|Pass
exact|"Manthan Steels India Limited"|Manthan Steels India Limited (U87474KA2021PLC101918)|Manthan Steels India Limited (U87474KA2021PLC101918)|1|1|1|Pass
CIN|"u87474ka2021plc101918"|Manthan Steels India Limited (U87474KA2021PLC101918)|Manthan Steels India Limited (U87474KA2021PLC101918)|1|1|1|Pass
abbreviation|"manthan steels india ltd."|Manthan Steels India Limited (U87474KA2021PLC101918)|Manthan Steels India Limited (U87474KA2021PLC101918)|1|1|1|Pass
punctuation|"  Manthan ,   Steels ,   India ,   Limited  "|Manthan Steels India Limited (U87474KA2021PLC101918)|Manthan Steels India Limited (U87474KA2021PLC101918)|1|1|1|Pass
prefix|"Manthan Steels India Lim"|Manthan Steels India Limited (U87474KA2021PLC101918)|Manthan Steels India Limited (U87474KA2021PLC101918)|1|1|1|Pass
miss|"Mathan Steels India Limited"|Manthan Steels India Limited (U87474KA2021PLC101918)|Manthan Steels India Limited (U87474KA2021PLC101918)|1|1|1|Pass
miss|"Manthan Stels India Limited"|Manthan Steels India Limited (U87474KA2021PLC101918)|Manthan Steels India Limited (U87474KA2021PLC101918)|1|1|1|Pass
extra|"Mannthan Steels India Limited"|Manthan Steels India Limited (U87474KA2021PLC101918)|Manthan Steels India Limited (U87474KA2021PLC101918)|1|1|1|Pass
extra|"Manthan Steeels India Limited"|Manthan Steels India Limited (U87474KA2021PLC101918)|Manthan Steels India Limited (U87474KA2021PLC101918)|1|1|1|Pass
wrong|"Maxthan Steels India Limited"|Manthan Steels India Limited (U87474KA2021PLC101918)|Manthan Steels India Limited (U87474KA2021PLC101918)|1|1|1|Pass
wrong|"Manthan Stxels India Limited"|Manthan Steels India Limited (U87474KA2021PLC101918)|Manthan Steels India Limited (U87474KA2021PLC101918)|1|1|1|Pass
swap|"Mnathan Steels India Limited"|Manthan Steels India Limited (U87474KA2021PLC101918)|Manthan Steels India Limited (U87474KA2021PLC101918)|1|1|1|Pass
swap|"Manthan Setels India Limited"|Manthan Steels India Limited (U87474KA2021PLC101918)|Manthan Steels India Limited (U87474KA2021PLC101918)|1|1|1|Pass
multi-word|"Maxthan Setels India Limited"|Manthan Steels India Limited (U87474KA2021PLC101918)|Manthan Steels India Limited (U87474KA2021PLC101918)|1|1|3|Pass
two edits|"Maxthaz Steels India Limited"|Manthan Steels India Limited (U87474KA2021PLC101918)|Manthan Steels India Limited (U87474KA2021PLC101918)|1|1|3|Pass
exact|"Nilgirica Foods Limited"|Nilgirica Foods Limited (U85618WB2013PLC102466)|Nilgirica Foods Limited (U85618WB2013PLC102466)|1|1|1|Pass
CIN|"u85618wb2013plc102466"|Nilgirica Foods Limited (U85618WB2013PLC102466)|Nilgirica Foods Limited (U85618WB2013PLC102466)|1|1|1|Pass
abbreviation|"nilgirica foods ltd."|Nilgirica Foods Limited (U85618WB2013PLC102466)|Nilgirica Foods Limited (U85618WB2013PLC102466)|1|1|1|Pass
punctuation|"  Nilgirica ,   Foods ,   Limited  "|Nilgirica Foods Limited (U85618WB2013PLC102466)|Nilgirica Foods Limited (U85618WB2013PLC102466)|1|1|1|Pass
prefix|"Nilgirica Foods Lim"|Nilgirica Foods Limited (U85618WB2013PLC102466)|Nilgirica Foods Limited (U85618WB2013PLC102466)|1|1|1|Pass
miss|"Nigirica Foods Limited"|Nilgirica Foods Limited (U85618WB2013PLC102466)|Nilgirica Foods Limited (U85618WB2013PLC102466)|1|1|1|Pass
miss|"Nilgirica Fods Limited"|Nilgirica Foods Limited (U85618WB2013PLC102466)|Nilgirica Foods Limited (U85618WB2013PLC102466)|1|1|1|Pass
extra|"Nillgirica Foods Limited"|Nilgirica Foods Limited (U85618WB2013PLC102466)|Nilgirica Foods Limited (U85618WB2013PLC102466)|1|1|1|Pass
extra|"Nilgirica Fooods Limited"|Nilgirica Foods Limited (U85618WB2013PLC102466)|Nilgirica Foods Limited (U85618WB2013PLC102466)|1|1|1|Pass
wrong|"Nixgirica Foods Limited"|Nilgirica Foods Limited (U85618WB2013PLC102466)|Nilgirica Foods Limited (U85618WB2013PLC102466)|1|1|1|Pass
wrong|"Nilgirica Foxds Limited"|Nilgirica Foods Limited (U85618WB2013PLC102466)|Nilgirica Foods Limited (U85618WB2013PLC102466)|1|1|1|Pass
swap|"Nligirica Foods Limited"|Nilgirica Foods Limited (U85618WB2013PLC102466)|Nilgirica Foods Limited (U85618WB2013PLC102466)|1|1|1|Pass
swap|"Nilgirica Foods Limited"|Nilgirica Foods Limited (U85618WB2013PLC102466)|Nilgirica Foods Limited (U85618WB2013PLC102466)|1|1|1|Pass
multi-word|"Nixgirica Foods Limited"|Nilgirica Foods Limited (U85618WB2013PLC102466)|Nilgirica Foods Limited (U85618WB2013PLC102466)|1|1|3|Pass
two edits|"Nixgiricz Foods Limited"|Nilgirica Foods Limited (U85618WB2013PLC102466)|Nilgirica Foods Limited (U85618WB2013PLC102466)|1|1|3|Pass
exact|"Harbourly Agro India Private Limited"|Harbourly Agro India Private Limited (U53217MH1991PTC102603)|Harbourly Agro India Private Limited (U53217MH1991PTC102603)|1|1|1|Pass
CIN|"u53217mh1991ptc102603"|Harbourly Agro India Private Limited (U53217MH1991PTC102603)|Harbourly Agro India Private Limited (U53217MH1991PTC102603)|1|1|1|Pass
abbreviation|"harbourly agro india pvt. ltd."|Harbourly Agro India Private Limited (U53217MH1991PTC102603)|Harbourly Agro India Private Limited (U53217MH1991PTC102603)|1|1|1|Pass
punctuation|"  Harbourly ,   Agro ,   India ,   Private ,   Limited  "|Harbourly Agro India Private Limited (U53217MH1991PTC102603)|Harbourly Agro India Private Limited (U53217MH1991PTC102603)|1|1|1|Pass
prefix|"Harbourly Agro India Private Lim"|Harbourly Agro India Private Limited (U53217MH1991PTC102603)|Harbourly Agro India Private Limited (U53217MH1991PTC102603)|1|1|1|Pass
miss|"Habourly Agro India Private Limited"|Harbourly Agro India Private Limited (U53217MH1991PTC102603)|Harbourly Agro India Private Limited (U53217MH1991PTC102603)|1|1|1|Pass
miss|"Harbourly Ago India Private Limited"|Harbourly Agro India Private Limited (U53217MH1991PTC102603)|Harbourly Agro India Private Limited (U53217MH1991PTC102603)|1|1|1|Pass
extra|"Harrbourly Agro India Private Limited"|Harbourly Agro India Private Limited (U53217MH1991PTC102603)|Harbourly Agro India Private Limited (U53217MH1991PTC102603)|1|1|1|Pass
extra|"Harbourly Agrro India Private Limited"|Harbourly Agro India Private Limited (U53217MH1991PTC102603)|Harbourly Agro India Private Limited (U53217MH1991PTC102603)|1|1|1|Pass
wrong|"Haxbourly Agro India Private Limited"|Harbourly Agro India Private Limited (U53217MH1991PTC102603)|Harbourly Agro India Private Limited (U53217MH1991PTC102603)|1|1|1|Pass
wrong|"Harbourly Agxo India Private Limited"|Harbourly Agro India Private Limited (U53217MH1991PTC102603)|Harbourly Agro India Private Limited (U53217MH1991PTC102603)|1|1|1|Pass
swap|"Hrabourly Agro India Private Limited"|Harbourly Agro India Private Limited (U53217MH1991PTC102603)|Harbourly Agro India Private Limited (U53217MH1991PTC102603)|1|1|1|Pass
swap|"Harbourly Argo India Private Limited"|Harbourly Agro India Private Limited (U53217MH1991PTC102603)|Harbourly Agro India Private Limited (U53217MH1991PTC102603)|1|1|1|Pass
multi-word|"Haxbourly Argo India Private Limited"|Harbourly Agro India Private Limited (U53217MH1991PTC102603)|Harbourly Agro India Private Limited (U53217MH1991PTC102603)|1|1|3|Pass
two edits|"Haxbourlz Agro India Private Limited"|Harbourly Agro India Private Limited (U53217MH1991PTC102603)|Harbourly Agro India Private Limited (U53217MH1991PTC102603)|1|1|3|Pass
exact|"Vasundhra Packaging Limited"|Vasundhra Packaging Limited (U86586MH2014PLC102740)|Vasundhra Packaging Limited (U86586MH2014PLC102740)|1|1|1|Pass
CIN|"u86586mh2014plc102740"|Vasundhra Packaging Limited (U86586MH2014PLC102740)|Vasundhra Packaging Limited (U86586MH2014PLC102740)|1|1|1|Pass
abbreviation|"vasundhra packaging ltd."|Vasundhra Packaging Limited (U86586MH2014PLC102740)|Vasundhra Packaging Limited (U86586MH2014PLC102740)|1|1|1|Pass
punctuation|"  Vasundhra ,   Packaging ,   Limited  "|Vasundhra Packaging Limited (U86586MH2014PLC102740)|Vasundhra Packaging Limited (U86586MH2014PLC102740)|1|1|1|Pass
prefix|"Vasundhra Packaging Lim"|Vasundhra Packaging Limited (U86586MH2014PLC102740)|Vasundhra Packaging Limited (U86586MH2014PLC102740)|1|1|1|Pass
miss|"Vaundhra Packaging Limited"|Vasundhra Packaging Limited (U86586MH2014PLC102740)|Vasundhra Packaging Limited (U86586MH2014PLC102740)|1|1|1|Pass
miss|"Vasundhra Pakaging Limited"|Vasundhra Packaging Limited (U86586MH2014PLC102740)|Vasundhra Packaging Limited (U86586MH2014PLC102740)|1|1|1|Pass
extra|"Vassundhra Packaging Limited"|Vasundhra Packaging Limited (U86586MH2014PLC102740)|Vasundhra Packaging Limited (U86586MH2014PLC102740)|1|1|1|Pass
extra|"Vasundhra Pacckaging Limited"|Vasundhra Packaging Limited (U86586MH2014PLC102740)|Vasundhra Packaging Limited (U86586MH2014PLC102740)|1|1|1|Pass
wrong|"Vaxundhra Packaging Limited"|Vasundhra Packaging Limited (U86586MH2014PLC102740)|Vasundhra Packaging Limited (U86586MH2014PLC102740)|1|1|1|Pass
wrong|"Vasundhra Paxkaging Limited"|Vasundhra Packaging Limited (U86586MH2014PLC102740)|Vasundhra Packaging Limited (U86586MH2014PLC102740)|1|1|1|Pass
swap|"Vsaundhra Packaging Limited"|Vasundhra Packaging Limited (U86586MH2014PLC102740)|Vasundhra Packaging Limited (U86586MH2014PLC102740)|1|1|1|Pass
swap|"Vasundhra Pcakaging Limited"|Vasundhra Packaging Limited (U86586MH2014PLC102740)|Vasundhra Packaging Limited (U86586MH2014PLC102740)|1|1|1|Pass
multi-word|"Vaxundhra Pcakaging Limited"|Vasundhra Packaging Limited (U86586MH2014PLC102740)|Vasundhra Packaging Limited (U86586MH2014PLC102740)|1|1|3|Pass
two edits|"Vaxundhrz Packaging Limited"|Vasundhra Packaging Limited (U86586MH2014PLC102740)|Vasundhra Packaging Limited (U86586MH2014PLC102740)|1|1|3|Pass
exact|"Harbourly Software India Private Limited"|Harbourly Software India Private Limited (U34882MH2008PTC103151)|Harbourly Software India Private Limited (U34882MH2008PTC103151)|1|1|1|Pass
CIN|"u34882mh2008ptc103151"|Harbourly Software India Private Limited (U34882MH2008PTC103151)|Harbourly Software India Private Limited (U34882MH2008PTC103151)|1|1|1|Pass
abbreviation|"harbourly software india pvt. ltd."|Harbourly Software India Private Limited (U34882MH2008PTC103151)|Harbourly Software India Private Limited (U34882MH2008PTC103151)|1|1|1|Pass
punctuation|"  Harbourly ,   Software ,   India ,   Private ,   Limited  "|Harbourly Software India Private Limited (U34882MH2008PTC103151)|Harbourly Software India Private Limited (U34882MH2008PTC103151)|1|1|1|Pass
prefix|"Harbourly Software India Private Lim"|Harbourly Software India Private Limited (U34882MH2008PTC103151)|Harbourly Software India Private Limited (U34882MH2008PTC103151)|1|1|1|Pass
miss|"Habourly Software India Private Limited"|Harbourly Software India Private Limited (U34882MH2008PTC103151)|Harbourly Software India Private Limited (U34882MH2008PTC103151)|1|1|1|Pass
miss|"Harbourly Sotware India Private Limited"|Harbourly Software India Private Limited (U34882MH2008PTC103151)|Harbourly Software India Private Limited (U34882MH2008PTC103151)|1|1|1|Pass
extra|"Harrbourly Software India Private Limited"|Harbourly Software India Private Limited (U34882MH2008PTC103151)|Harbourly Software India Private Limited (U34882MH2008PTC103151)|1|1|1|Pass
extra|"Harbourly Sofftware India Private Limited"|Harbourly Software India Private Limited (U34882MH2008PTC103151)|Harbourly Software India Private Limited (U34882MH2008PTC103151)|1|1|1|Pass
wrong|"Haxbourly Software India Private Limited"|Harbourly Software India Private Limited (U34882MH2008PTC103151)|Harbourly Software India Private Limited (U34882MH2008PTC103151)|1|1|1|Pass
wrong|"Harbourly Soxtware India Private Limited"|Harbourly Software India Private Limited (U34882MH2008PTC103151)|Harbourly Software India Private Limited (U34882MH2008PTC103151)|1|1|1|Pass
swap|"Hrabourly Software India Private Limited"|Harbourly Software India Private Limited (U34882MH2008PTC103151)|Harbourly Software India Private Limited (U34882MH2008PTC103151)|1|1|1|Pass
swap|"Harbourly Sfotware India Private Limited"|Harbourly Software India Private Limited (U34882MH2008PTC103151)|Harbourly Software India Private Limited (U34882MH2008PTC103151)|1|1|1|Pass
multi-word|"Haxbourly Sfotware India Private Limited"|Harbourly Software India Private Limited (U34882MH2008PTC103151)|Harbourly Software India Private Limited (U34882MH2008PTC103151)|1|1|3|Pass
two edits|"Haxbourlz Software India Private Limited"|Harbourly Software India Private Limited (U34882MH2008PTC103151)|Harbourly Software India Private Limited (U34882MH2008PTC103151)|1|1|3|Pass
exact|"Westbrooke Steels Limited"|Westbrooke Steels Limited (U21546KA2008PLC103425)|Westbrooke Steels Limited (U21546KA2008PLC103425)|1|1|1|Pass
CIN|"u21546ka2008plc103425"|Westbrooke Steels Limited (U21546KA2008PLC103425)|Westbrooke Steels Limited (U21546KA2008PLC103425)|1|1|1|Pass
abbreviation|"westbrooke steels ltd."|Westbrooke Steels Limited (U21546KA2008PLC103425)|Westbrooke Steels Limited (U21546KA2008PLC103425)|1|1|1|Pass
punctuation|"  Westbrooke ,   Steels ,   Limited  "|Westbrooke Steels Limited (U21546KA2008PLC103425)|Westbrooke Steels Limited (U21546KA2008PLC103425)|1|1|1|Pass
prefix|"Westbrooke Steels Lim"|Westbrooke Steels Limited (U21546KA2008PLC103425)|Westbrooke Steels Limited (U21546KA2008PLC103425)|1|1|1|Pass
miss|"Wetbrooke Steels Limited"|Westbrooke Steels Limited (U21546KA2008PLC103425)|Westbrooke Steels Limited (U21546KA2008PLC103425)|1|1|1|Pass
miss|"Westbrooke Stels Limited"|Westbrooke Steels Limited (U21546KA2008PLC103425)|Westbrooke Steels Limited (U21546KA2008PLC103425)|1|1|1|Pass
extra|"Wesstbrooke Steels Limited"|Westbrooke Steels Limited (U21546KA2008PLC103425)|Westbrooke Steels Limited (U21546KA2008PLC103425)|1|1|1|Pass
extra|"Westbrooke Steeels Limited"|Westbrooke Steels Limited (U21546KA2008PLC103425)|Westbrooke Steels Limited (U21546KA2008PLC103425)|1|1|1|Pass
wrong|"Wextbrooke Steels Limited"|Westbrooke Steels Limited (U21546KA2008PLC103425)|Westbrooke Steels Limited (U21546KA2008PLC103425)|1|1|1|Pass
wrong|"Westbrooke Stxels Limited"|Westbrooke Steels Limited (U21546KA2008PLC103425)|Westbrooke Steels Limited (U21546KA2008PLC103425)|1|1|1|Pass
swap|"Wsetbrooke Steels Limited"|Westbrooke Steels Limited (U21546KA2008PLC103425)|Westbrooke Steels Limited (U21546KA2008PLC103425)|1|1|1|Pass
swap|"Westbrooke Setels Limited"|Westbrooke Steels Limited (U21546KA2008PLC103425)|Westbrooke Steels Limited (U21546KA2008PLC103425)|1|1|1|Pass
multi-word|"Wextbrooke Setels Limited"|Westbrooke Steels Limited (U21546KA2008PLC103425)|Westbrooke Steels Limited (U21546KA2008PLC103425)|1|1|3|Pass
two edits|"Wextbrookz Steels Limited"|Westbrooke Steels Limited (U21546KA2008PLC103425)|Westbrooke Steels Limited (U21546KA2008PLC103425)|1|1|3|Pass
exact|"Girnar Infra (India) Limited"|Girnar Infra (India) Limited (U75355DL2019PLC103562)|Girnar Infra (India) Limited (U75355DL2019PLC103562)|1|1|1|Pass
CIN|"u75355dl2019plc103562"|Girnar Infra (India) Limited (U75355DL2019PLC103562)|Girnar Infra (India) Limited (U75355DL2019PLC103562)|1|1|1|Pass
abbreviation|"girnar infra (india) ltd."|Girnar Infra (India) Limited (U75355DL2019PLC103562)|Girnar Infra (India) Limited (U75355DL2019PLC103562)|1|1|1|Pass
punctuation|"  Girnar ,   Infra ,   (India) ,   Limited  "|Girnar Infra (India) Limited (U75355DL2019PLC103562)|Girnar Infra (India) Limited (U75355DL2019PLC103562)|1|1|1|Pass
prefix|"Girnar Infra (India) Lim"|Girnar Infra (India) Limited (U75355DL2019PLC103562)|Girnar Infra (India) Limited (U75355DL2019PLC103562)|1|1|1|Pass
miss|"Ginar Infra (India) Limited"|Girnar Infra (India) Limited (U75355DL2019PLC103562)|Girnar Infra (India) Limited (U75355DL2019PLC103562)|1|1|1|Pass
miss|"Girnar Inra (India) Limited"|Girnar Infra (India) Limited (U75355DL2019PLC103562)|Girnar Infra (India) Limited (U75355DL2019PLC103562)|1|1|1|Pass
extra|"Girrnar Infra (India) Limited"|Girnar Infra (India) Limited (U75355DL2019PLC103562)|Girnar Infra (India) Limited (U75355DL2019PLC103562)|1|1|1|Pass
extra|"Girnar Inffra (India) Limited"|Girnar Infra (India) Limited (U75355DL2019PLC103562)|Girnar Infra (India) Limited (U75355DL2019PLC103562)|1|1|1|Pass
wrong|"Gixnar Infra (India) Limited"|Girnar Infra (India) Limited (U75355DL2019PLC103562)|Girnar Infra (India) Limited (U75355DL2019PLC103562)|1|1|1|Pass
wrong|"Girnar Inxra (India) Limited"|Girnar Infra (India) Limited (U75355DL2019PLC103562)|Girnar Infra (India) Limited (U75355DL2019PLC103562)|1|1|1|Pass
swap|"Grinar Infra (India) Limited"|Girnar Infra (India) Limited (U75355DL2019PLC103562)|Girnar Infra (India) Limited (U75355DL2019PLC103562)|1|1|1|Pass
swap|"Girnar Ifnra (India) Limited"|Girnar Infra (India) Limited (U75355DL2019PLC103562)|Girnar Infra (India) Limited (U75355DL2019PLC103562)|1|1|1|Pass
multi-word|"Gixnar Ifnra (India) Limited"|Girnar Infra (India) Limited (U75355DL2019PLC103562)|Girnar Infra (India) Limited (U75355DL2019PLC103562)|1|1|3|Pass
two edits|"Gixnaz Infra (India) Limited"|Girnar Infra (India) Limited (U75355DL2019PLC103562)|Girnar Infra (India) Limited (U75355DL2019PLC103562)|1|1|3|Pass
exact|"Rangoliya Trading Limited"|Rangoliya Trading Limited (U99973WB1988PLC103699)|Rangoliya Trading Limited (U99973WB1988PLC103699)|1|1|1|Pass
CIN|"u99973wb1988plc103699"|Rangoliya Trading Limited (U99973WB1988PLC103699)|Rangoliya Trading Limited (U99973WB1988PLC103699)|1|1|1|Pass
abbreviation|"rangoliya trading ltd."|Rangoliya Trading Limited (U99973WB1988PLC103699)|Rangoliya Trading Limited (U99973WB1988PLC103699)|1|1|1|Pass
punctuation|"  Rangoliya ,   Trading ,   Limited  "|Rangoliya Trading Limited (U99973WB1988PLC103699)|Rangoliya Trading Limited (U99973WB1988PLC103699)|1|1|1|Pass
prefix|"Rangoliya Trading Lim"|Rangoliya Trading Limited (U99973WB1988PLC103699)|Rangoliya Trading Limited (U99973WB1988PLC103699)|1|1|1|Pass
miss|"Ragoliya Trading Limited"|Rangoliya Trading Limited (U99973WB1988PLC103699)|Rangoliya Trading Limited (U99973WB1988PLC103699)|1|1|1|Pass
miss|"Rangoliya Trding Limited"|Rangoliya Trading Limited (U99973WB1988PLC103699)|Rangoliya Trading Limited (U99973WB1988PLC103699)|1|1|1|Pass
extra|"Ranngoliya Trading Limited"|Rangoliya Trading Limited (U99973WB1988PLC103699)|Rangoliya Trading Limited (U99973WB1988PLC103699)|1|1|1|Pass
extra|"Rangoliya Traading Limited"|Rangoliya Trading Limited (U99973WB1988PLC103699)|Rangoliya Trading Limited (U99973WB1988PLC103699)|1|1|1|Pass
wrong|"Raxgoliya Trading Limited"|Rangoliya Trading Limited (U99973WB1988PLC103699)|Rangoliya Trading Limited (U99973WB1988PLC103699)|1|1|1|Pass
wrong|"Rangoliya Trxding Limited"|Rangoliya Trading Limited (U99973WB1988PLC103699)|Rangoliya Trading Limited (U99973WB1988PLC103699)|1|1|1|Pass
swap|"Rnagoliya Trading Limited"|Rangoliya Trading Limited (U99973WB1988PLC103699)|Rangoliya Trading Limited (U99973WB1988PLC103699)|1|1|1|Pass
swap|"Rangoliya Tarding Limited"|Rangoliya Trading Limited (U99973WB1988PLC103699)|Rangoliya Trading Limited (U99973WB1988PLC103699)|1|1|1|Pass
multi-word|"Raxgoliya Tarding Limited"|Rangoliya Trading Limited (U99973WB1988PLC103699)|Rangoliya Trading Limited (U99973WB1988PLC103699)|1|1|3|Pass
two edits|"Raxgoliyz Trading Limited"|Rangoliya Trading Limited (U99973WB1988PLC103699)|Rangoliya Trading Limited (U99973WB1988PLC103699)|1|1|3|Pass
exact|"Rangoliya Steels India Private Limited"|Rangoliya Steels India Private Limited (U64631GJ2023PTC103973)|Rangoliya Steels India Private Limited (U64631GJ2023PTC103973)|1|1|1|Pass
CIN|"u64631gj2023ptc103973"|Rangoliya Steels India Private Limited (U64631GJ2023PTC103973)|Rangoliya Steels India Private Limited (U64631GJ2023PTC103973)|1|1|1|Pass
abbreviation|"rangoliya steels india pvt. ltd."|Rangoliya Steels India Private Limited (U64631GJ2023PTC103973)|Rangoliya Steels India Private Limited (U64631GJ2023PTC103973)|1|1|1|Pass
punctuation|"  Rangoliya ,   Steels ,   India ,   Private ,   Limited  "|Rangoliya Steels India Private Limited (U64631GJ2023PTC103973)|Rangoliya Steels India Private Limited (U64631GJ2023PTC103973)|1|1|1|Pass
prefix|"Rangoliya Steels India Private Lim"|Rangoliya Steels India Private Limited (U64631GJ2023PTC103973)|Rangoliya Steels India Private Limited (U64631GJ2023PTC103973)|1|1|1|Pass
miss|"Ragoliya Steels India Private Limited"|Rangoliya Steels India Private Limited (U64631GJ2023PTC103973)|Rangoliya Steels India Private Limited (U64631GJ2023PTC103973)|1|1|1|Pass
miss|"Rangoliya Stels India Private Limited"|Rangoliya Steels India Private Limited (U64631GJ2023PTC103973)|Rangoliya Steels India Private Limited (U64631GJ2023PTC103973)|1|1|1|Pass
extra|"Ranngoliya Steels India Private Limited"|Rangoliya Steels India Private Limited (U64631GJ2023PTC103973)|Rangoliya Steels India Private Limited (U64631GJ2023PTC103973)|1|1|1|Pass
extra|"Rangoliya Steeels India Private Limited"|Rangoliya Steels India Private Limited (U64631GJ2023PTC103973)|Rangoliya Steels India Private Limited (U64631GJ2023PTC103973)|1|1|1|Pass
wrong|"Raxgoliya Steels India Private Limited"|Rangoliya Steels India Private Limited (U64631GJ2023PTC103973)|Rangoliya Steels India Private Limited (U64631GJ2023PTC103973)|1|1|1|Pass
wrong|"Rangoliya Stxels India Private Limited"|Rangoliya Steels India Private Limited (U64631GJ2023PTC103973)|Rangoliya Steels India Private Limited (U64631GJ2023PTC103973)|1|1|1|Pass
swap|"Rnagoliya Steels India Private Limited"|Rangoliya Steels India Private Limited (U64631GJ2023PTC103973)|Rangoliya Steels India Private Limited (U64631GJ2023PTC103973)|1|1|1|Pass
swap|"Rangoliya Setels India Private Limited"|Rangoliya Steels India Private Limited (U64631GJ2023PTC103973)|Rangoliya Steels India Private Limited (U64631GJ2023PTC103973)|1|1|1|Pass
multi-word|"Raxgoliya Setels India Private Limited"|Rangoliya Steels India Private Limited (U64631GJ2023PTC103973)|Rangoliya Steels India Private Limited (U64631GJ2023PTC103973)|1|1|3|Pass
two edits|"Raxgoliyz Steels India Private Limited"|Rangoliya Steels India Private Limited (U64631GJ2023PTC103973)|Rangoliya Steels India Private Limited (U64631GJ2023PTC103973)|1|1|3|Pass
exact|"Udayan Infra Limited"|Udayan Infra Limited (U64183RJ1994PLC104521)|Udayan Infra Limited (U64183RJ1994PLC104521)|1|1|1|Pass
CIN|"u64183rj1994plc104521"|Udayan Infra Limited (U64183RJ1994PLC104521)|Udayan Infra Limited (U64183RJ1994PLC104521)|1|1|1|Pass
abbreviation|"udayan infra ltd."|Udayan Infra Limited (U64183RJ1994PLC104521)|Udayan Infra Limited (U64183RJ1994PLC104521)|1|1|1|Pass
punctuation|"  Udayan ,   Infra ,   Limited  "|Udayan Infra Limited (U64183RJ1994PLC104521)|Udayan Infra Limited (U64183RJ1994PLC104521)|1|1|1|Pass
prefix|"Udayan Infra Lim"|Udayan Infra Limited (U64183RJ1994PLC104521)|Udayan Infra Limited (U64183RJ1994PLC104521)|1|1|1|Pass
miss|"Udyan Infra Limited"|Udayan Infra Limited (U64183RJ1994PLC104521)|Udayan Infra Limited (U64183RJ1994PLC104521)|1|1|1|Pass
miss|"Udayan Inra Limited"|Udayan Infra Limited (U64183RJ1994PLC104521)|Udayan Infra Limited (U64183RJ1994PLC104521)|1|1|1|Pass
extra|"Udaayan Infra Limited"|Udayan Infra Limited (U64183RJ1994PLC104521)|Udayan Infra Limited (U64183RJ1994PLC104521)|1|1|1|Pass
extra|"Udayan Inffra Limited"|Udayan Infra Limited (U64183RJ1994PLC104521)|Udayan Infra Limited (U64183RJ1994PLC104521)|1|1|1|Pass
wrong|"Udxyan Infra Limited"|Udayan Infra Limited (U64183RJ1994PLC104521)|Udayan Infra Limited (U64183RJ1994PLC104521)|1|1|1|Pass
wrong|"Udayan Inxra Limited"|Udayan Infra Limited (U64183RJ1994PLC104521)|Udayan Infra Limited (U64183RJ1994PLC104521)|1|1|1|Pass
swap|"Uadyan Infra Limited"|Udayan Infra Limited (U64183RJ1994PLC104521)|Udayan Infra Limited (U64183RJ1994PLC104521)|1|1|1|Pass
swap|"Udayan Ifnra Limited"|Udayan Infra Limited (U64183RJ1994PLC104521)|Udayan Infra Limited (U64183RJ1994PLC104521)|1|1|1|Pass
multi-word|"Udxyan Ifnra Limited"|Udayan Infra Limited (U64183RJ1994PLC104521)|Udayan Infra Limited (U64183RJ1994PLC104521)|1|1|3|Pass
two edits|"Udxyaz Infra Limited"|Udayan Infra Limited (U64183RJ1994PLC104521)|Udayan Infra Limited (U64183RJ1994PLC104521)|1|1|3|Pass
exact|"Devgiri Packaging India Private Limited"|Devgiri Packaging India Private Limited (U19841WB2015PTC105480)|Devgiri Packaging India Private Limited (U19841WB2015PTC105480)|1|1|1|Pass
CIN|"u19841wb2015ptc105480"|Devgiri Packaging India Private Limited (U19841WB2015PTC105480)|Devgiri Packaging India Private Limited (U19841WB2015PTC105480)|1|1|1|Pass
abbreviation|"devgiri packaging india pvt. ltd."|Devgiri Packaging India Private Limited (U19841WB2015PTC105480)|Devgiri Packaging India Private Limited (U19841WB2015PTC105480)|1|1|1|Pass
punctuation|"  Devgiri ,   Packaging ,   India ,   Private ,   Limited  "|Devgiri Packaging India Private Limited (U19841WB2015PTC105480)|Devgiri Packaging India Private Limited (U19841WB2015PTC105480)|1|1|1|Pass
prefix|"Devgiri Packaging India Private Lim"|Devgiri Packaging India Private Limited (U19841WB2015PTC105480)|Devgiri Packaging India Private Limited (U19841WB2015PTC105480)|1|1|1|Pass
miss|"Degiri Packaging India Private Limited"|Devgiri Packaging India Private Limited (U19841WB2015PTC105480)|Devgiri Packaging India Private Limited (U19841WB2015PTC105480)|1|1|1|Pass
miss|"Devgiri Pakaging India Private Limited"|Devgiri Packaging India Private Limited (U19841WB2015PTC105480)|Devgiri Packaging India Private Limited (U19841WB2015PTC105480)|1|1|1|Pass
extra|"Devvgiri Packaging India Private Limited"|Devgiri Packaging India Private Limited (U19841WB2015PTC105480)|Devgiri Packaging India Private Limited (U19841WB2015PTC105480)|1|1|1|Pass
extra|"Devgiri Pacckaging India Private Limited"|Devgiri Packaging India Private Limited (U19841WB2015PTC105480)|Devgiri Packaging India Private Limited (U19841WB2015PTC105480)|1|1|1|Pass
wrong|"Dexgiri Packaging India Private Limited"|Devgiri Packaging India Private Limited (U19841WB2015PTC105480)|Devgiri Packaging India Private Limited (U19841WB2015PTC105480)|1|1|1|Pass
wrong|"Devgiri Paxkaging India Private Limited"|Devgiri Packaging India Private Limited (U19841WB2015PTC105480)|Devgiri Packaging India Private Limited (U19841WB2015PTC105480)|1|1|1|Pass
swap|"Dvegiri Packaging India Private Limited"|Devgiri Packaging India Private Limited (U19841WB2015PTC105480)|Devgiri Packaging India Private Limited (U19841WB2015PTC105480)|1|1|1|Pass
swap|"Devgiri Pcakaging India Private Limited"|Devgiri Packaging India Private Limited (U19841WB2015PTC105480)|Devgiri Packaging India Private Limited (U19841WB2015PTC105480)|1|1|1|Pass
multi-word|"Dexgiri Pcakaging India Private Limited"|Devgiri Packaging India Private Limited (U19841WB2015PTC105480)|Devgiri Packaging India Private Limited (U19841WB2015PTC105480)|1|1|3|Pass
two edits|"Dexgirz Packaging India Private Limited"|Devgiri Packaging India Private Limited (U19841WB2015PTC105480)|Devgiri Packaging India Private Limited (U19841WB2015PTC105480)|1|1|3|Pass
exact|"Indrayani Packaging (India) Private Limited"|Indrayani Packaging (India) Private Limited (U89691DL2001PTC106302)|Indrayani Packaging (India) Private Limited (U89691DL2001PTC106302)|1|1|1|Pass
CIN|"u89691dl2001ptc106302"|Indrayani Packaging (India) Private Limited (U89691DL2001PTC106302)|Indrayani Packaging (India) Private Limited (U89691DL2001PTC106302)|1|1|1|Pass
abbreviation|"indrayani packaging (india) pvt. ltd."|Indrayani Packaging (India) Private Limited (U89691DL2001PTC106302)|Indrayani Packaging (India) Private Limited (U89691DL2001PTC106302)|1|1|1|Pass
punctuation|"  Indrayani ,   Packaging ,   (India) ,   Private ,   Limited  "|Indrayani Packaging (India) Private Limited (U89691DL2001PTC106302)|Indrayani Packaging (India) Private Limited (U89691DL2001PTC106302)|1|1|1|Pass
prefix|"Indrayani Packaging (India) Private Lim"|Indrayani Packaging (India) Private Limited (U89691DL2001PTC106302)|Indrayani Packaging (India) Private Limited (U89691DL2001PTC106302)|1|1|1|Pass
miss|"Inrayani Packaging (India) Private Limited"|Indrayani Packaging (India) Private Limited (U89691DL2001PTC106302)|Indrayani Packaging (India) Private Limited (U89691DL2001PTC106302)|1|1|1|Pass
miss|"Indrayani Pakaging (India) Private Limited"|Indrayani Packaging (India) Private Limited (U89691DL2001PTC106302)|Indrayani Packaging (India) Private Limited (U89691DL2001PTC106302)|1|1|1|Pass
extra|"Inddrayani Packaging (India) Private Limited"|Indrayani Packaging (India) Private Limited (U89691DL2001PTC106302)|Indrayani Packaging (India) Private Limited (U89691DL2001PTC106302)|1|1|1|Pass
extra|"Indrayani Pacckaging (India) Private Limited"|Indrayani Packaging (India) Private Limited (U89691DL2001PTC106302)|Indrayani Packaging (India) Private Limited (U89691DL2001PTC106302)|1|1|1|Pass
wrong|"Inxrayani Packaging (India) Private Limited"|Indrayani Packaging (India) Private Limited (U89691DL2001PTC106302)|Indrayani Packaging (India) Private Limited (U89691DL2001PTC106302)|1|1|1|Pass
wrong|"Indrayani Paxkaging (India) Private Limited"|Indrayani Packaging (India) Private Limited (U89691DL2001PTC106302)|Indrayani Packaging (India) Private Limited (U89691DL2001PTC106302)|1|1|1|Pass
swap|"Idnrayani Packaging (India) Private Limited"|Indrayani Packaging (India) Private Limited (U89691DL2001PTC106302)|Indrayani Packaging (India) Private Limited (U89691DL2001PTC106302)|1|1|1|Pass
swap|"Indrayani Pcakaging (India) Private Limited"|Indrayani Packaging (India) Private Limited (U89691DL2001PTC106302)|Indrayani Packaging (India) Private Limited (U89691DL2001PTC106302)|1|1|1|Pass
multi-word|"Inxrayani Pcakaging (India) Private Limited"|Indrayani Packaging (India) Private Limited (U89691DL2001PTC106302)|Indrayani Packaging (India) Private Limited (U89691DL2001PTC106302)|1|1|3|Pass
two edits|"Inxrayanz Packaging (India) Private Limited"|Indrayani Packaging (India) Private Limited (U89691DL2001PTC106302)|Indrayani Packaging (India) Private Limited (U89691DL2001PTC106302)|1|1|3|Pass
exact|"Orchidale Electricals India Limited"|Orchidale Electricals India Limited (U35223KL2024PLC106439)|Orchidale Electricals India Limited (U35223KL2024PLC106439)|1|1|1|Pass
CIN|"u35223kl2024plc106439"|Orchidale Electricals India Limited (U35223KL2024PLC106439)|Orchidale Electricals India Limited (U35223KL2024PLC106439)|1|1|1|Pass
abbreviation|"orchidale electricals india ltd."|Orchidale Electricals India Limited (U35223KL2024PLC106439)|Orchidale Electricals India Limited (U35223KL2024PLC106439)|1|1|1|Pass
punctuation|"  Orchidale ,   Electricals ,   India ,   Limited  "|Orchidale Electricals India Limited (U35223KL2024PLC106439)|Orchidale Electricals India Limited (U35223KL2024PLC106439)|1|1|1|Pass
prefix|"Orchidale Electricals India Lim"|Orchidale Electricals India Limited (U35223KL2024PLC106439)|Orchidale Electricals India Limited (U35223KL2024PLC106439)|1|1|1|Pass
miss|"Orhidale Electricals India Limited"|Orchidale Electricals India Limited (U35223KL2024PLC106439)|Orchidale Electricals India Limited (U35223KL2024PLC106439)|1|1|1|Pass
miss|"Orchidale Elctricals India Limited"|Orchidale Electricals India Limited (U35223KL2024PLC106439)|Orchidale Electricals India Limited (U35223KL2024PLC106439)|1|1|1|Pass
extra|"Orcchidale Electricals India Limited"|Orchidale Electricals India Limited (U35223KL2024PLC106439)|Orchidale Electricals India Limited (U35223KL2024PLC106439)|1|1|1|Pass
extra|"Orchidale Eleectricals India Limited"|Orchidale Electricals India Limited (U35223KL2024PLC106439)|Orchidale Electricals India Limited (U35223KL2024PLC106439)|1|1|1|Pass
wrong|"Orxhidale Electricals India Limited"|Orchidale Electricals India Limited (U35223KL2024PLC106439)|Orchidale Electricals India Limited (U35223KL2024PLC106439)|1|1|1|Pass
wrong|"Orchidale Elxctricals India Limited"|Orchidale Electricals India Limited (U35223KL2024PLC106439)|Orchidale Electricals India Limited (U35223KL2024PLC106439)|1|1|1|Pass
swap|"Ocrhidale Electricals India Limited"|Orchidale Electricals India Limited (U35223KL2024PLC106439)|Orchidale Electricals India Limited (U35223KL2024PLC106439)|1|1|1|Pass
swap|"Orchidale Eelctricals India Limited"|Orchidale Electricals India Limited (U35223KL2024PLC106439)|Orchidale Electricals India Limited (U35223KL2024PLC106439)|1|1|1|Pass
multi-word|"Orxhidale Eelctricals India Limited"|Orchidale Electricals India Limited (U35223KL2024PLC106439)|Orchidale Electricals India Limited (U35223KL2024PLC106439)|1|1|3|Pass
two edits|"Orxhidalz Electricals India Limited"|Orchidale Electricals India Limited (U35223KL2024PLC106439)|Orchidale Electricals India Limited (U35223KL2024PLC106439)|1|1|3|Pass
exact|"Rangoliya Textiles India Private Limited"|Rangoliya Textiles India Private Limited (U86288KA2010PTC106576)|Rangoliya Textiles India Private Limited (U86288KA2010PTC106576)|1|1|1|Pass
CIN|"u86288ka2010ptc106576"|Rangoliya Textiles India Private Limited (U86288KA2010PTC106576)|Rangoliya Textiles India Private Limited (U86288KA2010PTC106576)|1|1|1|Pass
abbreviation|"rangoliya textiles india pvt. ltd."|Rangoliya Textiles India Private Limited (U86288KA2010PTC106576)|Rangoliya Textiles India Private Limited (U86288KA2010PTC106576)|1|1|1|Pass
punctuation|"  Rangoliya ,   Textiles ,   India ,   Private ,   Limited  "|Rangoliya Textiles India Private Limited (U86288KA2010PTC106576)|Rangoliya Textiles India Private Limited (U86288KA2010PTC106576)|1|1|1|Pass
prefix|"Rangoliya Textiles India Private Lim"|Rangoliya Textiles India Private Limited (U86288KA2010PTC106576)|Rangoliya Textiles India Private Limited (U86288KA2010PTC106576)|1|1|1|Pass
miss|"Ragoliya Textiles India Private Limited"|Rangoliya Textiles India Private Limited (U86288KA2010PTC106576)|Rangoliya Textiles India Private Limited (U86288KA2010PTC106576)|1|1|1|Pass
miss|"Rangoliya Tetiles India Private Limited"|Rangoliya Textiles India Private Limited (U86288KA2010PTC106576)|Rangoliya Textiles India Private Limited (U86288KA2010PTC106576)|1|1|1|Pass
extra|"Ranngoliya Textiles India Private Limited"|Rangoliya Textiles India Private Limited (U86288KA2010PTC106576)|Rangoliya Textiles India Private Limited (U86288KA2010PTC106576)|1|1|1|Pass
extra|"Rangoliya Texxtiles India Private Limited"|Rangoliya Textiles India Private Limited (U86288KA2010PTC106576)|Rangoliya Textiles India Private Limited (U86288KA2010PTC106576)|1|1|1|Pass
wrong|"Raxgoliya Textiles India Private Limited"|Rangoliya Textiles India Private Limited (U86288KA2010PTC106576)|Rangoliya Textiles India Private Limited (U86288KA2010PTC106576)|1|1|1|Pass
wrong|"Rangoliya Textiles India Private Limited"|Rangoliya Textiles India Private Limited (U86288KA2010PTC106576)|Rangoliya Textiles India Private Limited (U86288KA2010PTC106576)|1|1|1|Pass
swap|"Rnagoliya Textiles India Private Limited"|Rangoliya Textiles India Private Limited (U86288KA2010PTC106576)|Rangoliya Textiles India Private Limited (U86288KA2010PTC106576)|1|1|1|Pass
swap|"Rangoliya Txetiles India Private Limited"|Rangoliya Textiles India Private Limited (U86288KA2010PTC106576)|Rangoliya Textiles India Private Limited (U86288KA2010PTC106576)|1|1|1|Pass
multi-word|"Raxgoliya Txetiles India Private Limited"|Rangoliya Textiles India Private Limited (U86288KA2010PTC106576)|Rangoliya Textiles India Private Limited (U86288KA2010PTC106576)|1|1|3|Pass
two edits|"Raxgoliyz Textiles India Private Limited"|Rangoliya Textiles India Private Limited (U86288KA2010PTC106576)|Rangoliya Textiles India Private Limited (U86288KA2010PTC106576)|1|1|3|Pass
exact|"Orchidale Trading (India) Private Limited"|Orchidale Trading (India) Private Limited (U94768MH1999PTC106713)|Orchidale Trading (India) Private Limited (U94768MH1999PTC106713)|1|1|1|Pass
CIN|"u94768mh1999ptc106713"|Orchidale Trading (India) Private Limited (U94768MH1999PTC106713)|Orchidale Trading (India) Private Limited (U94768MH1999PTC106713)|1|1|1|Pass
abbreviation|"orchidale trading (india) pvt. ltd."|Orchidale Trading (India) Private Limited (U94768MH1999PTC106713)|Orchidale Trading (India) Private Limited (U94768MH1999PTC106713)|1|1|1|Pass
punctuation|"  Orchidale ,   Trading ,   (India) ,   Private ,   Limited  "|Orchidale Trading (India) Private Limited (U94768MH1999PTC106713)|Orchidale Trading (India) Private Limited (U94768MH1999PTC106713)|1|1|1|Pass
prefix|"Orchidale Trading (India) Private Lim"|Orchidale Trading (India) Private Limited (U94768MH1999PTC106713)|Orchidale Trading (India) Private Limited (U94768MH1999PTC106713)|1|1|1|Pass
miss|"Orhidale Trading (India) Private Limited"|Orchidale Trading (India) Private Limited (U94768MH1999PTC106713)|Orchidale Trading (India) Private Limited (U94768MH1999PTC106713)|1|1|1|Pass
miss|"Orchidale Trding (India) Private Limited"|Orchidale Trading (India) Private Limited (U94768MH1999PTC106713)|Orchidale Trading (India) Private Limited (U94768MH1999PTC106713)|1|1|1|Pass
extra|"Orcchidale Trading (India) Private Limited"|Orchidale Trading (India) Private Limited (U94768MH1999PTC106713)|Orchidale Trading (India) Private Limited (U94768MH1999PTC106713)|1|1|1|Pass
extra|"Orchidale Traading (India) Private Limited"|Orchidale Trading (India) Private Limited (U94768MH1999PTC106713)|Orchidale Trading (India) Private Limited (U94768MH1999PTC106713)|1|1|1|Pass
wrong|"Orxhidale Trading (India) Private Limited"|Orchidale Trading (India) Private Limited (U94768MH1999PTC106713)|Orchidale Trading (India) Private Limited (U94768MH1999PTC106713)|1|1|1|Pass
wrong|"Orchidale Trxding (India) Private Limited"|Orchidale Trading (India) Private Limited (U94768MH1999PTC106713)|Orchidale Trading (India) Private Limited (U94768MH1999PTC106713)|1|1|1|Pass
swap|"Ocrhidale Trading (India) Private Limited"|Orchidale Trading (India) Private Limited (U94768MH1999PTC106713)|Orchidale Trading (India) Private Limited (U94768MH1999PTC106713)|1|1|1|Pass
swap|"Orchidale Tarding (India) Private Limited"|Orchidale Trading (India) Private Limited (U94768MH1999PTC106713)|Orchidale Trading (India) Private Limited (U94768MH1999PTC106713)|1|1|1|Pass
multi-word|"Orxhidale Tarding (India) Private Limited"|Orchidale Trading (India) Private Limited (U94768MH1999PTC106713)|Orchidale Trading (India) Private Limited (U94768MH1999PTC106713)|1|1|3|Pass
two edits|"Orxhidalz Trading (India) Private Limited"|Orchidale Trading (India) Private Limited (U94768MH1999PTC106713)|Orchidale Trading (India) Private Limited (U94768MH1999PTC106713)|1|1|3|Pass
exact|"Vasundhra Agro India Limited"|Vasundhra Agro India Limited (U32382KA2017PLC106987)|Vasundhra Agro India Limited (U32382KA2017PLC106987)|1|1|1|Pass
CIN|"u32382ka2017plc106987"|Vasundhra Agro India Limited (U32382KA2017PLC106987)|Vasundhra Agro India Limited (U32382KA2017PLC106987)|1|1|1|Pass
abbreviation|"vasundhra agro india ltd."|Vasundhra Agro India Limited (U32382KA2017PLC106987)|Vasundhra Agro India Limited (U32382KA2017PLC106987)|1|1|1|Pass
punctuation|"  Vasundhra ,   Agro ,   India ,   Limited  "|Vasundhra Agro India Limited (U32382KA2017PLC106987)|Vasundhra Agro India Limited (U32382KA2017PLC106987)|1|1|1|Pass
prefix|"Vasundhra Agro India Lim"|Vasundhra Agro India Limited (U32382KA2017PLC106987)|Vasundhra Agro India Limited (U32382KA2017PLC106987)|1|1|1|Pass
miss|"Vaundhra Agro India Limited"|Vasundhra Agro India Limited (U32382KA2017PLC106987)|Vasundhra Agro India Limited (U32382KA2017PLC106987)|1|1|1|Pass
miss|"Vasundhra Ago India Limited"|Vasundhra Agro India Limited (U32382KA2017PLC106987)|Vasundhra Agro India Limited (U32382KA2017PLC106987)|1|1|1|Pass
extra|"Vassundhra Agro India Limited"|Vasundhra Agro India Limited (U32382KA2017PLC106987)|Vasundhra Agro India Limited (U32382KA2017PLC106987)|1|1|1|Pass
extra|"Vasundhra Agrro India Limited"|Vasundhra Agro India Limited (U32382KA2017PLC106987)|Vasundhra Agro India Limited (U32382KA2017PLC106987)|1|1|1|Pass
wrong|"Vaxundhra Agro India Limited"|Vasundhra Agro India Limited (U32382KA2017PLC106987)|Vasundhra Agro India Limited (U32382KA2017PLC106987)|1|1|1|Pass
wrong|"Vasundhra Agxo India Limited"|Vasundhra Agro India Limited (U32382KA2017PLC106987)|Vasundhra Agro India Limited (U32382KA2017PLC106987)|1|1|1|Pass
swap|"Vsaundhra Agro India Limited"|Vasundhra Agro India Limited (U32382KA2017PLC106987)|Vasundhra Agro India Limited (U32382KA2017PLC106987)|1|1|1|Pass
swap|"Vasundhra Argo India Limited"|Vasundhra Agro India Limited (U32382KA2017PLC106987)|Vasundhra Agro India Limited (U32382KA2017PLC106987)|1|1|1|Pass
multi-word|"Vaxundhra Argo India Limited"|Vasundhra Agro India Limited (U32382KA2017PLC106987)|Vasundhra Agro India Limited (U32382KA2017PLC106987)|1|1|3|Pass
two edits|"Vaxundhrz Agro India Limited"|Vasundhra Agro India Limited (U32382KA2017PLC106987)|Vasundhra Agro India Limited (U32382KA2017PLC106987)|1|1|3|Pass
exact|"Indrayani Steels Limited"|Indrayani Steels Limited (U80811WB2021PLC107124)|Indrayani Steels Limited (U80811WB2021PLC107124)|1|1|1|Pass
CIN|"u80811wb2021plc107124"|Indrayani Steels Limited (U80811WB2021PLC107124)|Indrayani Steels Limited (U80811WB2021PLC107124)|1|1|1|Pass
abbreviation|"indrayani steels ltd."|Indrayani Steels Limited (U80811WB2021PLC107124)|Indrayani Steels Limited (U80811WB2021PLC107124)|1|1|1|Pass
punctuation|"  Indrayani ,   Steels ,   Limited  "|Indrayani Steels Limited (U80811WB2021PLC107124)|Indrayani Steels Limited (U80811WB2021PLC107124)|1|1|1|Pass
prefix|"Indrayani Steels Lim"|Indrayani Steels Limited (U80811WB2021PLC107124)|Indrayani Steels Limited (U80811WB2021PLC107124)|1|1|1|Pass
miss|"Inrayani Steels Limited"|Indrayani Steels Limited (U80811WB2021PLC107124)|Indrayani Steels Limited (U80811WB2021PLC107124)|1|1|1|Pass
miss|"Indrayani Stels Limited"|Indrayani Steels Limited (U80811WB2021PLC107124)|Indrayani Steels Limited (U80811WB2021PLC107124)|1|1|1|Pass
extra|"Inddrayani Steels Limited"|Indrayani Steels Limited (U80811WB2021PLC107124)|Indrayani Steels Limited (U80811WB2021PLC107124)|1|1|1|Pass
extra|"Indrayani Steeels Limited"|Indrayani Steels Limited (U80811WB2021PLC107124)|Indrayani Steels Limited (U80811WB2021PLC107124)|1|1|1|Pass
wrong|"Inxrayani Steels Limited"|Indrayani Steels Limited (U80811WB2021PLC107124)|Indrayani Steels Limited (U80811WB2021PLC107124)|1|1|1|Pass
wrong|"Indrayani Stxels Limited"|Indrayani Steels Limited (U80811WB2021PLC107124)|Indrayani Steels Limited (U80811WB2021PLC107124)|1|1|1|Pass
swap|"Idnrayani Steels Limited"|Indrayani Steels Limited (U80811WB2021PLC107124)|Indrayani Steels Limited (U80811WB2021PLC107124)|1|1|1|Pass
swap|"Indrayani Setels Limited"|Indrayani Steels Limited (U80811WB2021PLC107124)|Indrayani Steels Limited (U80811WB2021PLC107124)|1|1|1|Pass
multi-word|"Inxrayani Setels Limited"|Indrayani Steels Limited (U80811WB2021PLC107124)|Indrayani Steels Limited (U80811WB2021PLC107124)|1|1|3|Pass
two edits|"Inxrayanz Steels Limited"|Indrayani Steels Limited (U80811WB2021PLC107124)|Indrayani Steels Limited (U80811WB2021PLC107124)|1|1|3|Pass
exact|"Udayan Textiles Private Limited"|Udayan Textiles Private Limited (U84444MH1986PTC107261)|Udayan Textiles Private Limited (U84444MH1986PTC107261)|1|1|1|Pass
CIN|"u84444mh1986ptc107261"|Udayan Textiles Private Limited (U84444MH1986PTC107261)|Udayan Textiles Private Limited (U84444MH1986PTC107261)|1|1|1|Pass
abbreviation|"udayan textiles pvt. ltd."|Udayan Textiles Private Limited (U84444MH1986PTC107261)|Udayan Textiles Private Limited (U84444MH1986PTC107261)|1|1|1|Pass
punctuation|"  Udayan ,   Textiles ,   Private ,   Limited  "|Udayan Textiles Private Limited (U84444MH1986PTC107261)|Udayan Textiles Private Limited (U84444MH1986PTC107261)|1|1|1|Pass
prefix|"Udayan Textiles Private Lim"|Udayan Textiles Private Limited (U84444MH1986PTC107261)|Udayan Textiles Private Limited (U84444MH1986PTC107261)|1|1|1|Pass
miss|"Udyan Textiles Private Limited"|Udayan Textiles Private Limited (U84444MH1986PTC107261)|Udayan Textiles Private Limited (U84444MH1986PTC107261)|1|1|1|Pass
miss|"Udayan Tetiles Private Limited"|Udayan Textiles Private Limited (U84444MH1986PTC107261)|Udayan Textiles Private Limited (U84444MH1986PTC107261)|1|1|1|Pass
extra|"Udaayan Textiles Private Limited"|Udayan Textiles Private Limited (U84444MH1986PTC107261)|Udayan Textiles Private Limited (U84444MH1986PTC107261)|1|1|1|Pass
extra|"Udayan Texxtiles Private Limited"|Udayan Textiles Private Limited (U84444MH1986PTC107261)|Udayan Textiles Private Limited (U84444MH1986PTC107261)|1|1|1|Pass
wrong|"Udxyan Textiles Private Limited"|Udayan Textiles Private Limited (U84444MH1986PTC107261)|Udayan Textiles Private Limited (U84444MH1986PTC107261)|1|1|1|Pass
wrong|"Udayan Textiles Private Limited"|Udayan Textiles Private Limited (U84444MH1986PTC107261)|Udayan Textiles Private Limited (U84444MH1986PTC107261)|1|1|1|Pass
swap|"Uadyan Textiles Private Limited"|Udayan Textiles Private Limited (U84444MH1986PTC107261)|Udayan Textiles Private Limited (U84444MH1986PTC107261)|1|1|1|Pass
swap|"Udayan Txetiles Private Limited"|Udayan Textiles Private Limited (U84444MH1986PTC107261)|Udayan Textiles Private Limited (U84444MH1986PTC107261)|1|1|1|Pass
multi-word|"Udxyan Txetiles Private Limited"|Udayan Textiles Private Limited (U84444MH1986PTC107261)|Udayan Textiles Private Limited (U84444MH1986PTC107261)|1|1|3|Pass
two edits|"Udxyaz Textiles Private Limited"|Udayan Textiles Private Limited (U84444MH1986PTC107261)|Udayan Textiles Private Limited (U84444MH1986PTC107261)|1|1|3|Pass
exact|"Quillon Textiles India Private Limited"|Quillon Textiles India Private Limited (U45844DL2005PTC107535)|Quillon Textiles India Private Limited (U45844DL2005PTC107535)|1|1|1|Pass
CIN|"u45844dl2005ptc107535"|Quillon Textiles India Private Limited (U45844DL2005PTC107535)|Quillon Textiles India Private Limited (U45844DL2005PTC107535)|1|1|1|Pass
abbreviation|"quillon textiles india pvt. ltd."|Quillon Textiles India Private Limited (U45844DL2005PTC107535)|Quillon Textiles India Private Limited (U45844DL2005PTC107535)|1|1|1|Pass
punctuation|"  Quillon ,   Textiles ,   India ,   Private ,   Limited  "|Quillon Textiles India Private Limited (U45844DL2005PTC107535)|Quillon Textiles India Private Limited (U45844DL2005PTC107535)|1|1|1|Pass
prefix|"Quillon Textiles India Private Lim"|Quillon Textiles India Private Limited (U45844DL2005PTC107535)|Quillon Textiles India Private Limited (U45844DL2005PTC107535)|1|1|1|Pass
miss|"Qullon Textiles India Private Limited"|Quillon Textiles India Private Limited (U45844DL2005PTC107535)|Quillon Textiles India Private Limited (U45844DL2005PTC107535)|1|1|1|Pass
miss|"Quillon Tetiles India Private Limited"|Quillon Textiles India Private Limited (U45844DL2005PTC107535)|Quillon Textiles India Private Limited (U45844DL2005PTC107535)|1|1|1|Pass
extra|"Quiillon Textiles India Private Limited"|Quillon Textiles India Private Limited (U45844DL2005PTC107535)|Quillon Textiles India Private Limited (U45844DL2005PTC107535)|1|1|1|Pass
extra|"Quillon Texxtiles India Private Limited"|Quillon Textiles India Private Limited (U45844DL2005PTC107535)|Quillon Textiles India Private Limited (U45844DL2005PTC107535)|1|1|1|Pass
wrong|"Quxllon Textiles India Private Limited"|Quillon Textiles India Private Limited (U45844DL2005PTC107535)|Quillon Textiles India Private Limited (U45844DL2005PTC107535)|1|1|1|Pass
wrong|"Quillon Textiles India Private Limited"|Quillon Textiles India Private Limited (U45844DL2005PTC107535)|Quillon Textiles India Private Limited (U45844DL2005PTC107535)|1|1|1|Pass
swap|"Qiullon Textiles India Private Limited"|Quillon Textiles India Private Limited (U45844DL2005PTC107535)|Quillon Textiles India Private Limited (U45844DL2005PTC107535)|1|1|1|Pass
swap|"Quillon Txetiles India Private Limited"|Quillon Textiles India Private Limited (U45844DL2005PTC107535)|Quillon Textiles India Private Limited (U45844DL2005PTC107535)|1|1|1|Pass
multi-word|"Quxllon Txetiles India Private Limited"|Quillon Textiles India Private Limited (U45844DL2005PTC107535)|Quillon Textiles India Private Limited (U45844DL2005PTC107535)|1|1|3|Pass
two edits|"Quxlloz Textiles India Private Limited"|Quillon Textiles India Private Limited (U45844DL2005PTC107535)|Quillon Textiles India Private Limited (U45844DL2005PTC107535)|1|1|3|Pass
exact|"Aarohan Packaging India Limited"|Aarohan Packaging India Limited (U84305KL1999PLC108905)|Aarohan Packaging India Limited (U84305KL1999PLC108905)|1|1|1|Pass
CIN|"u84305kl1999plc108905"|Aarohan Packaging India Limited (U84305KL1999PLC108905)|Aarohan Packaging India Limited (U84305KL1999PLC108905)|1|1|1|Pass
abbreviation|"aarohan packaging india ltd."|Aarohan Packaging India Limited (U84305KL1999PLC108905)|Aarohan Packaging India Limited (U84305KL1999PLC108905)|1|1|1|Pass
punctuation|"  Aarohan ,   Packaging ,   India ,   Limited  "|Aarohan Packaging India Limited (U84305KL1999PLC108905)|Aarohan Packaging India Limited (U84305KL1999PLC108905)|1|1|1|Pass
prefix|"Aarohan Packaging India Lim"|Aarohan Packaging India Limited (U84305KL1999PLC108905)|Aarohan Packaging India Limited (U84305KL1999PLC108905)|1|1|1|Pass
miss|"Aaohan Packaging India Limited"|Aarohan Packaging India Limited (U84305KL1999PLC108905)|Aarohan Packaging India Limited (U84305KL1999PLC108905)|1|1|1|Pass
miss|"Aarohan Pakaging India Limited"|Aarohan Packaging India Limited (U84305KL1999PLC108905)|Aarohan Packaging India Limited (U84305KL1999PLC108905)|1|1|1|Pass
extra|"Aarrohan Packaging India Limited"|Aarohan Packaging India Limited (U84305KL1999PLC108905)|Aarohan Packaging India Limited (U84305KL1999PLC108905)|1|1|1|Pass
extra|"Aarohan Pacckaging India Limited"|Aarohan Packaging India Limited (U84305KL1999PLC108905)|Aarohan Packaging India Limited (U84305KL1999PLC108905)|1|1|1|Pass
wrong|"Aaxohan Packaging India Limited"|Aarohan Packaging India Limited (U84305KL1999PLC108905)|Aarohan Packaging India Limited (U84305KL1999PLC108905)|1|1|1|Pass
wrong|"Aarohan Paxkaging India Limited"|Aarohan Packaging India Limited (U84305KL1999PLC108905)|Aarohan Packaging India Limited (U84305KL1999PLC108905)|1|1|1|Pass
swap|"Araohan Packaging India Limited"|Aarohan Packaging India Limited (U84305KL1999PLC108905)|Aarohan Packaging India Limited (U84305KL1999PLC108905)|1|1|1|Pass
swap|"Aarohan Pcakaging India Limited"|Aarohan Packaging India Limited (U84305KL1999PLC108905)|Aarohan Packaging India Limited (U84305KL1999PLC108905)|1|1|1|Pass
multi-word|"Aaxohan Pcakaging India Limited"|Aarohan Packaging India Limited (U84305KL1999PLC108905)|Aarohan Packaging India Limited (U84305KL1999PLC108905)|1|1|3|Pass
two edits|"Aaxohaz Packaging India Limited"|Aarohan Packaging India Limited (U84305KL1999PLC108905)|Aarohan Packaging India Limited (U84305KL1999PLC108905)|1|1|3|Pass
exact|"Tarangini Infra Private Limited"|Tarangini Infra Private Limited (U68991MH2022PTC109179)|Tarangini Infra Private Limited (U68991MH2022PTC109179)|1|1|1|Pass
CIN|"u68991mh2022ptc109179"|Tarangini Infra Private Limited (U68991MH2022PTC109179)|Tarangini Infra Private Limited (U68991MH2022PTC109179)|1|1|1|Pass
abbreviation|"tarangini infra pvt. ltd."|Tarangini Infra Private Limited (U68991MH2022PTC109179)|Tarangini Infra Private Limited (U68991MH2022PTC109179)|1|1|1|Pass
punctuation|"  Tarangini ,   Infra ,   Private ,   Limited  "|Tarangini Infra Private Limited (U68991MH2022PTC109179)|Tarangini Infra Private Limited (U68991MH2022PTC109179)|1|1|1|Pass
prefix|"Tarangini Infra Private Lim"|Tarangini Infra Private Limited (U68991MH2022PTC109179)|Tarangini Infra Private Limited (U68991MH2022PTC109179)|1|1|1|Pass
miss|"Taangini Infra Private Limited"|Tarangini Infra Private Limited (U68991MH2022PTC109179)|Tarangini Infra Private Limited (U68991MH2022PTC109179)|1|1|1|Pass
miss|"Tarangini Inra Private Limited"|Tarangini Infra Private Limited (U68991MH2022PTC109179)|Tarangini Infra Private Limited (U68991MH2022PTC109179)|1|1|1|Pass
extra|"Tarrangini Infra Private Limited"|Tarangini Infra Private Limited (U68991MH2022PTC109179)|Tarangini Infra Private Limited (U68991MH2022PTC109179)|1|1|1|Pass
extra|"Tarangini Inffra Private Limited"|Tarangini Infra Private Limited (U68991MH2022PTC109179)|Tarangini Infra Private Limited (U68991MH2022PTC109179)|1|1|1|Pass
wrong|"Taxangini Infra Private Limited"|Tarangini Infra Private Limited (U68991MH2022PTC109179)|Tarangini Infra Private Limited (U68991MH2022PTC109179)|1|1|1|Pass
wrong|"Tarangini Inxra Private Limited"|Tarangini Infra Private Limited (U68991MH2022PTC109179)|Tarangini Infra Private Limited (U68991MH2022PTC109179)|1|1|1|Pass
swap|"Traangini Infra Private Limited"|Tarangini Infra Private Limited (U68991MH2022PTC109179)|Tarangini Infra Private Limited (U68991MH2022PTC109179)|1|1|1|Pass
swap|"Tarangini Ifnra Private Limited"|Tarangini Infra Private Limited (U68991MH2022PTC109179)|Tarangini Infra Private Limited (U68991MH2022PTC109179)|1|1|1|Pass
multi-word|"Taxangini Ifnra Private Limited"|Tarangini Infra Private Limited (U68991MH2022PTC109179)|Tarangini Infra Private Limited (U68991MH2022PTC109179)|1|1|3|Pass
two edits|"Taxanginz Infra Private Limited"|Tarangini Infra Private Limited (U68991MH2022PTC109179)|Tarangini Infra Private Limited (U68991MH2022PTC109179)|1|1|3|Pass
exact|"Chandika Infra Private Limited"|Chandika Infra Private Limited (U82246UP1986PTC110960)|Chandika Infra Private Limited (U82246UP1986PTC110960)|1|1|1|Pass
CIN|"u82246up1986ptc110960"|Chandika Infra Private Limited (U82246UP1986PTC110960)|Chandika Infra Private Limited (U82246UP1986PTC110960)|1|1|1|Pass
abbreviation|"chandika infra pvt. ltd."|Chandika Infra Private Limited (U82246UP1986PTC110960)|Chandika Infra Private Limited (U82246UP1986PTC110960)|1|1|1|Pass
punctuation|"  Chandika ,   Infra ,   Private ,   Limited  "|Chandika Infra Private Limited (U82246UP1986PTC110960)|Chandika Infra Private Limited (U82246UP1986PTC110960)|1|1|1|Pass
prefix|"Chandika Infra Private Lim"|Chandika Infra Private Limited (U82246UP1986PTC110960)|Chandika Infra Private Limited (U82246UP1986PTC110960)|1|1|1|Pass
miss|"Chndika Infra Private Limited"|Chandika Infra Private Limited (U82246UP1986PTC110960)|Chandika Infra Private Limited (U82246UP1986PTC110960)|1|1|1|Pass
miss|"Chandika Inra Private Limited"|Chandika Infra Private Limited (U82246UP1986PTC110960)|Chandika Infra Private Limited (U82246UP1986PTC110960)|1|1|1|Pass
extra|"Chaandika Infra Private Limited"|Chandika Infra Private Limited (U82246UP1986PTC110960)|Chandika Infra Private Limited (U82246UP1986PTC110960)|1|1|1|Pass
extra|"Chandika Inffra Private Limited"|Chandika Infra Private Limited (U82246UP1986PTC110960)|Chandika Infra Private Limited (U82246UP1986PTC110960)|1|1|1|Pass
wrong|"Chxndika Infra Private Limited"|Chandika Infra Private Limited (U82246UP1986PTC110960)|Chandika Infra Private Limited (U82246UP1986PTC110960)|1|1|1|Pass
wrong|"Chandika Inxra Private Limited"|Chandika Infra Private Limited (U82246UP1986PTC110960)|Chandika Infra Private Limited (U82246UP1986PTC110960)|1|1|1|Pass
swap|"Cahndika Infra Private Limited"|Chandika Infra Private Limited (U82246UP1986PTC110960)|Chandika Infra Private Limited (U82246UP1986PTC110960)|1|1|1|Pass
swap|"Chandika Ifnra Private Limited"|Chandika Infra Private Limited (U82246UP1986PTC110960)|Chandika Infra Private Limited (U82246UP1986PTC110960)|1|1|1|Pass
multi-word|"Chxndika Ifnra Private Limited"|Chandika Infra Private Limited (U82246UP1986PTC110960)|Chandika Infra Private Limited (U82246UP1986PTC110960)|1|1|3|Pass
two edits|"Chxndikz Infra Private Limited"|Chandika Infra Private Limited (U82246UP1986PTC110960)|Chandika Infra Private Limited (U82246UP1986PTC110960)|1|1|3|Pass
exact|"Parvatiya Agro Private Limited"|Parvatiya Agro Private Limited (U72092WB2015PTC111645)|Parvatiya Agro Private Limited (U72092WB2015PTC111645)|1|1|1|Pass
CIN|"u72092wb2015ptc111645"|Parvatiya Agro Private Limited (U72092WB2015PTC111645)|Parvatiya Agro Private Limited (U72092WB2015PTC111645)|1|1|1|Pass
abbreviation|"parvatiya agro pvt. ltd."|Parvatiya Agro Private Limited (U72092WB2015PTC111645)|Parvatiya Agro Private Limited (U72092WB2015PTC111645)|1|1|1|Pass
punctuation|"  Parvatiya ,   Agro ,   Private ,   Limited  "|Parvatiya Agro Private Limited (U72092WB2015PTC111645)|Parvatiya Agro Private Limited (U72092WB2015PTC111645)|1|1|1|Pass
prefix|"Parvatiya Agro Private Lim"|Parvatiya Agro Private Limited (U72092WB2015PTC111645)|Parvatiya Agro Private Limited (U72092WB2015PTC111645)|1|1|1|Pass
miss|"Pavatiya Agro Private Limited"|Parvatiya Agro Private Limited (U72092WB2015PTC111645)|Parvatiya Agro Private Limited (U72092WB2015PTC111645)|1|1|1|Pass
miss|"Parvatiya Ago Private Limited"|Parvatiya Agro Private Limited (U72092WB2015PTC111645)|Parvatiya Agro Private Limited (U72092WB2015PTC111645)|1|1|1|Pass
extra|"Parrvatiya Agro Private Limited"|Parvatiya Agro Private Limited (U72092WB2015PTC111645)|Parvatiya Agro Private Limited (U72092WB2015PTC111645)|1|1|1|Pass
extra|"Parvatiya Agrro Private Limited"|Parvatiya Agro Private Limited (U72092WB2015PTC111645)|Parvatiya Agro Private Limited (U72092WB2015PTC111645)|1|1|1|Pass
wrong|"Paxvatiya Agro Private Limited"|Parvatiya Agro Private Limited (U72092WB2015PTC111645)|Parvatiya Agro Private Limited (U72092WB2015PTC111645)|1|1|1|Pass
wrong|"Parvatiya Agxo Private Limited"|Parvatiya Agro Private Limited (U72092WB2015PTC111645)|Parvatiya Agro Private Limited (U72092WB2015PTC111645)|1|1|1|Pass
swap|"Pravatiya Agro Private Limited"|Parvatiya Agro Private Limited (U72092WB2015PTC111645)|Parvatiya Agro Private Limited (U72092WB2015PTC111645)|1|1|1|Pass
swap|"Parvatiya Argo Private Limited"|Parvatiya Agro Private Limited (U72092WB2015PTC111645)|Parvatiya Agro Private Limited (U72092WB2015PTC111645)|1|1|1|Pass
multi-word|"Paxvatiya Argo Private Limited"|Parvatiya Agro Private Limited (U72092WB2015PTC111645)|Parvatiya Agro Private Limited (U72092WB2015PTC111645)|1|1|3|Pass
two edits|"Paxvatiyz Agro Private Limited"|Parvatiya Agro Private Limited (U72092WB2015PTC111645)|Parvatiya Agro Private Limited (U72092WB2015PTC111645)|1|1|3|Pass
former|"Everline Foods Pvt Ltd"|Quillon Agro India Private Limited (U91543WB1991PTC100411)|Quillon Agro India Private Limited (U91543WB1991PTC100411)|1|1|3|Pass
former typo|"Eevrline Foods Pvt Ltd"|Quillon Agro India Private Limited (U91543WB1991PTC100411)|Quillon Agro India Private Limited (U91543WB1991PTC100411)|1|1|3|Pass
former|"Harbourly Electricals Private Limited"|Manthan Logistics Private Limited (U16488TG1997PTC100685)|Harbourly Electricals Private Limited (U78609RJ2019PTC145210)|2|2|3|Pass
former typo|"Hrabourly Electricals Private Limited"|Manthan Logistics Private Limited (U16488TG1997PTC100685)|Harbourly Electricals Private Limited (U78609RJ2019PTC145210)|2|2|3|Pass
former|"Udayan Healthcare Limited"|Vasundhra Packaging Limited (U86586MH2014PLC102740)|Udayan Healthcare Limited (U36867UP2001PLC136990)|3|3|3|Pass
former typo|"Uadyan Healthcare Limited"|Vasundhra Packaging Limited (U86586MH2014PLC102740)|Udayan Healthcare Limited (U36867UP2001PLC136990)|3|3|3|Pass
former|"Udayan Electricals Limited"|Rangoliya Trading Limited (U99973WB1988PLC103699)|Rangoliya Trading Limited (U99973WB1988PLC103699)|1|1|3|Pass
former typo|"Uadyan Electricals Limited"|Rangoliya Trading Limited (U99973WB1988PLC103699)|Rangoliya Trading Limited (U99973WB1988PLC103699)|1|1|3|Pass
former|"Vasundhra Trading Private Limited"|Chandika Infra Private Limited (U82246UP1986PTC110960)|Chandika Infra Private Limited (U82246UP1986PTC110960)|1|1|3|Pass
former typo|"Vsaundhra Trading Private Limited"|Chandika Infra Private Limited (U82246UP1986PTC110960)|Chandika Infra Private Limited (U82246UP1986PTC110960)|1|1|3|Pass
former|"Parvatiya Logistics Pvt Ltd"|Aarohan Steels Private Limited (U33639UP1993PTC111097)|Aarohan Steels Private Limited (U33639UP1993PTC111097)|1|1|3|Pass
former typo|"Pravatiya Logistics Pvt Ltd"|Aarohan Steels Private Limited (U33639UP1993PTC111097)|Aarohan Steels Private Limited (U33639UP1993PTC111097)|1|1|3|Pass
former|"Parvatiya Agro Pvt Ltd"|Chandika Agro Private Limited (U79530TN2001PTC112330)|Chandika Agro Private Limited (U79530TN2001PTC112330)|1|1|3|Pass
former typo|"Pravatiya Agro Pvt Ltd"|Chandika Agro Private Limited (U79530TN2001PTC112330)|Chandika Agro Private Limited (U79530TN2001PTC112330)|1|1|3|Pass
former|"Vasundhra Healthcare Private Limited"|Westbrooke Foods Private Limited (U42723KL2017PTC114385)|Vasundhra Healthcare Private Limited (U69439KL2013PTC117536)|3|3|3|Pass
former typo|"Vsaundhra Healthcare Private Limited"|Westbrooke Foods Private Limited (U42723KL2017PTC114385)|Vasundhra Healthcare Private Limited (U69439KL2013PTC117536)|3|3|3|Pass
former|"Manthan Steels Pvt Ltd"|Everline Healthcare Private Limited (U42594TN2009PTC114933)|Everline Healthcare Private Limited (U42594TN2009PTC114933)|1|1|3|Pass
former typo|"Mnathan Steels Pvt Ltd"|Everline Healthcare Private Limited (U42594TN2009PTC114933)|Everline Healthcare Private Limited (U42594TN2009PTC114933)|1|1|3|Pass
former|"Lotusfield Healthcare Pvt Ltd"|Tarangini Foods Private Limited (U95186RJ1992PTC115207)|Tarangini Foods Private Limited (U95186RJ1992PTC115207)|1|1|3|Pass
former typo|"Ltousfield Healthcare Pvt Ltd"|Tarangini Foods Private Limited (U95186RJ1992PTC115207)|Tarangini Foods Private Limited (U95186RJ1992PTC115207)|1|1|3|Pass
former|"Devgiri Software Pvt Ltd"|Orchidale Foods Private Limited (U42433UP1990PTC116029)|Orchidale Foods Private Limited (U42433UP1990PTC116029)|1|1|3|Pass
former typo|"Dvegiri Software Pvt Ltd"|Orchidale Foods Private Limited (U42433UP1990PTC116029)|Orchidale Foods Private Limited (U42433UP1990PTC116029)|1|1|3|Pass
former|"Udayan Chemicals Pvt Ltd"|Devgiri Chemicals Private Limited (U52469TN2007PTC116303)|Devgiri Chemicals Private Limited (U52469TN2007PTC116303)|1|1|3|Pass
former typo|"Uadyan Chemicals Pvt Ltd"|Devgiri Chemicals Private Limited (U52469TN2007PTC116303)|Devgiri Chemicals Private Limited (U52469TN2007PTC116303)|1|1|3|Pass
former|"Lotusfield Packaging Limited"|Parvatiya Infra Limited (U69598RJ2010PLC116577)|Parvatiya Infra Limited (U69598RJ2010PLC116577)|1|1|3|Pass
former typo|"Ltousfield Packaging Limited"|Parvatiya Infra Limited (U69598RJ2010PLC116577)|Parvatiya Infra Limited (U69598RJ2010PLC116577)|1|1|3|Pass
former|"Rangoliya Chemicals Pvt Ltd"|Devgiri Infra Private Limited (U99924WB1995PTC116988)|Devgiri Infra Private Limited (U99924WB1995PTC116988)|1|1|3|Pass
former typo|"Rnagoliya Chemicals Pvt Ltd"|Devgiri Infra Private Limited (U99924WB1995PTC116988)|Devgiri Infra Private Limited (U99924WB1995PTC116988)|1|1|3|Pass
former|"Tarangini Healthcare Pvt Ltd"|Girnar Healthcare Private Limited (U29988TG1989PTC117262)|Girnar Healthcare Private Limited (U29988TG1989PTC117262)|1|1|3|Pass
former typo|"Traangini Healthcare Pvt Ltd"|Girnar Healthcare Private Limited (U29988TG1989PTC117262)|Girnar Healthcare Private Limited (U29988TG1989PTC117262)|1|1|3|Pass
negative|"qqqzx999"|—|—|—|—|0|Pass
negative|"zzzzzz"|—|—|—|—|0|Pass
negative|"xyqv"|—|—|—|—|0|Pass
negative|"123xyz"|—|—|—|—|0|Pass
negative|"U63241UP2023PTC999999"|—|—|—|—|0|Pass
negative|"asdfghjkl"|—|—|—|—|0|Pass
negative|"xxxx private limited"|—|—|—|—|0|Pass
negative|"qwrty"|—|—|—|—|0|Pass
negative|"..."|—|—|—|—|0|Pass
negative|""|—|—|—|—|0|Pass
negative|"lorem ipsum"|—|—|—|—|0|Pass
negative|"zxqz trading"|—|—|—|—|0|Pass
