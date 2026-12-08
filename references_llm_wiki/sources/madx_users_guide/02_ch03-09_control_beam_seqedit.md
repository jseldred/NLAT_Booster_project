---
title: The MAD-X Program, User's Guide, Chapters 3 to 9 (program flow, control, file, table, beam, sequence editor, save state)
authors: CERN (MAD-X User's Guide, version 5.08.01; authors not read from these pages)
year: unknown (version 5.08.01)
identifier: none printed on these pages
source_file: references/MADX_Users_Guide.pdf
pages: 40-70
part: Chapters 3 to 9 (3 Program Flow, 4 General Control, 5 File Handling, 6 Table Handling, 7 Beam Handling, 8 Sequence Editor, 9 Save State). Chapters 1-2 (PDF 1-39) and 10-14 (PDF 71-113) are in other pages.
type: tutorial
topics: [madx, lattice-design, beam-parameters, lattice-optimization]
---

# MAD-X User's Guide, Chapters 3 to 9

Offset: PDF page = printed page + 2. Pages covered: PDF 40-70 (printed 38-68), all of Chapters 3 to 9. All pages were read from the text layer; PDF 58-60 (BEAM, equations 7.1 to 7.3) were also checked as images and match the text.

## Summary

Reference manual text for the MAD-X core commands. Chapter 3: IF/ELSEIF/ELSE, WHILE, MACRO/EXEC. Chapter 4: EXIT, HELP, SHOW, VALUE, OPTION (flag table), EXEC, SET, SYSTEM, TITLE, USE, SELECT, ADD2EXPR. Chapter 5: ASSIGN, CALL, CHDIR, RETURN, PRINT, PRINTF, file copy/rename/remove. Chapter 6: table commands (CREATE, DELETE, READTABLE, WRITE, SETVARS family, FILL, FILL KNOB, SHRINK). Chapter 7: the BEAM command with all attributes, the precedence rules between ENERGY, PC, GAMMA, BETA, BRHO, defaults, RESBEAM, BEAM->attribute access, BV flag. Chapter 8: SEQEDIT environment (FLATTEN, CYCLE, REFLECT, INSTALL, MOVE, REMOVE, REPLACE, EXTRACT, ENDEDIT), SAVE, DUMPSEQU. Chapter 9: SAVE STATE. The most important facts for a Booster design script: ENERGY in BEAM is the total energy (not kinetic) in GeV; the default particle is POSITRON, so PARTICLE=PROTON must be set; a BEAM command is required before USE (p. 58).

## Key numbers

| quantity | value | units | context | page |
|---|---|---|---|---|
| BEAM default PARTICLE | POSITRON | | Table 7.1 and attribute list | 58, 61 |
| BEAM default ENERGY | 1 | GeV | total energy per particle | 59, 61 |
| BEAM default MASS | $m_e \approx 0.511\times10^{-3}$ | GeV | | 58 |
| BEAM default CHARGE | 1 | units of proton charge | | 58 |
| BEAM default EX, EY, ET | 1 | m (Table 7.1 prints rad.m) | | 59, 61 |
| BEAM default KBUNCH | 1 | | | 60, 61 |
| BEAM default NPART | 0 | particles per bunch | | 60, 61 |
| BEAM default BCURRENT | 0 | A | | 60, 61 |
| BEAM default BUNCHED | TRUE | | | 61 |
| BEAM default RADIATE | FALSE | | | 61 |
| BEAM default BV | +1 | | | 60 |
| BEAM default PDAMP | 1, 1, 2 | | damping partition numbers (module-computed) | 61 |
| pmass printed by VALUE example | 0.938272046 | GeV | | 44 |
| clight/1000 printed by VALUE example | 299792.458 | | implies clight = 299792458 m/s | 44 |
| default SET FORMAT | "10d", "18.10g", "-18s" | | integer, float, string | 45 |
| nesting depth of IF and WHILE | at least 6 | levels | | 40, 41 |
| PRINTF max values | 100 | | per statement | 51 |
| SAVE default FILE | "save" | | | 68 |
| SAVE STATE default FOLDER | "save state" | | | 70 |

## Content

### Chapter 3. Program Flow Statements

#### 3.1 IF...ELSEIF...ELSE (p. 40)

```
IF (logical expression) { statements; }

ELSEIF (logical expression) { statements; }

ELSE { statements; }
```

The logical expression is one of

```
expr1 oper expr2
expr11 oper1 expr12   &&   expr21 oper2 expr22
expr11 oper1 expr12   ||   expr21 oper2 expr22
```

with `oper` one of:

| oper | meaning |
|---|---|
| `==` | equal |
| `<>` | not equal |
| `<` | less than |
| `>` | greater than |
| `<=` | less than or equal |
| `>=` | greater than or equal |

Expressions are arithmetic expressions of type real. The statements in the curly brackets are executed if the logical expression is true. ELSEIF is only possible (any number) behind an IF or another ELSEIF; its branch runs if its condition is true and no preceding IF/ELSEIF condition was true. ELSE is possible once, behind an IF or ELSEIF; it runs if none of the preceding conditions was true (p. 40).

Warning (p. 40): IF is a MAD-X special feature. MACRO or LINE placed inside IF...ELSEIF...ELSE can give silent or catastrophic errors, because MACRO and LINE contain (explicitly or implicitly) a closing curly bracket that unbalances the IF block. IF constructs can be nested to at least six levels.

#### 3.2 WHILE (p. 41)

```
WHILE (logical condition) { statements; }
```

Executes the statements while the condition is true. Same warning as for IF about MACRO and LINE inside the block. Nesting to at least six levels is possible. Example (first ten factorials):

```
n = 1; m = 1;
while (n <= 10) {
    m = m * n; value, m;
    n = n + 1;
};
```

#### 3.3 MACRO (p. 41-42)

```
label:    MACRO = { statements; };

label(arg1, ...,argn):     MACRO = { statements; };
```

First form: the group of statements is run with `EXEC, label;` exactly once per EXEC, any number of times. Second form: strings anywhere inside the statements are replaced by other strings, or by integer numbers, before execution ("a powerful construct and should be handled with care").

Simple example (p. 41):

```
simple(xx,yy): MACRO = { xx = yy*yy + xx; VALUE, xx;};
a = 3; b = 5;
EXEC, simple(a,b);
```
yields `a = 28 ;`

Passing arguments (p. 42). A `$` in front of an argument means the truncated integer value of the argument is used for the replacement, instead of the argument string.

```
tricky(xx,yy,zz): MACRO = {mzz.yy: xx, l = 1.yy, kzz = k.yy;};
n=0;
WHILE (n < 3) {
      n = n+1;
      EXEC, tricky(quadrupole, $n, 1);
      EXEC, tricky(sextupole, $n, 2);
};
```

Rules (p. 42):
- MAD-X allows only one level of inclusion of another IF...ELSEIF...ELSE, WHILE or MACRO statement inside a MACRO.
- Macros cannot be called with number arguments, only with string arguments. To pass numerical values, use variable names with `$`:

```
n1=99; n2=219;
EXEC, thismacro($n1, $n2);
```
instead of
```
EXEC, thismacro($99, $129); !        fails...
```

### Chapter 4. General Control Statements (p. 43-49)

Statements executed by the program core: I/O, element and sequence declaration, sequence manipulation, flow control, MACRO declaration, saving sequences in MAD-X or MAD-8 format (p. 43).

#### 4.1 EXIT, QUIT, STOP (p. 43)

Any of the three ends MAD-X execution.

```
EXIT;
QUIT;
STOP;
```

#### 4.2 HELP (p. 43)

`HELP, statement name;` prints all parameters and their default values for the statement, including basic element types.

#### 4.3 SHOW (p. 43)

`SHOW, command;` prints the command (typically `beam`, `beam%sequ`, or an element name) with the actual value of all its parameters.

#### 4.4 VALUE (p. 43-44)

`VALUE, expression{, expression} ;` evaluates the current value of all listed expressions, constants or variables and prints the result as MAD-X statements on the assigned output file.

```
a = clight/1000.;
value, a, pmass, exp(sqrt(2));
```
results in
```
a = 299792.458 ;
pmass = 0.938272046 ;
exp(sqrt(2)) = 4.113250379 ;
```

Note (not in source): `a = clight/1000.` printing 299792.458 means `clight` = 299792458 m/s; `pmass` is in GeV.

#### 4.5 OPTION (p. 44-45)

`OPTION, flag=logical;` sets logical flags. `OPTION, flag = true;` equals `OPTION, flag;`. `OPTION, flag = false;` equals `OPTION, -flag;`. Several flags in one command:

```
OPTION, ECHO, WARN=true, -INFO, VERBOSE=false;
```

Note (p. 44): to obtain the proper physics in TRACK with BBORBIT set to false, the closed-orbit search must be enabled (do not use ONEPASS). The option RBARC is for backward compatibility with MAD-8 up to version 8.23.06: in that version the RBEND length was taken as the arc length of an SBEND with inclined pole faces, contrary to the MAD-8 manual.

Table 4.1: flags of OPTION (p. 45). Names are printed with spaces in the text layer; the underscore form below is how the flags are normally written (e.g. `MISSING_FILE_FATAL`), but the PDF text shows a space.

| flag | default | effect if TRUE |
|---|---|---|
| ECHO | true | echoes the input on the standard output file |
| WARN | true | issues warning statements |
| INFO | true | issues information statements |
| DEBUG | false | issues debugging information |
| ECHOMACRO | false | issues macro expansion printout for debugging |
| VERBOSE | false | issues additional printout in makethin |
| TRACE | false | prints the system time after each command |
| VERIFY | false | issues a warning if an undefined variable is used |
| TELL | false | prints the current value of all options |
| RESET | false | resets all options to their defaults |
| MISSING FILE FATAL | false | missing a file triggers a fatal fault. This flag ONLY impacts the INTERA (text cut off in the source) |
| NO FATAL STOP | false | prevents madx from stopping in case of a fatal error. Use at your own risk |
| KEEP EXP MOVE | true | keeps the expression of the location after a move command |
| RBARC | true | converts the RBEND straight length into the arc length |
| THIN FOC | true | enables the $1/\rho^2$ focusing of thin dipoles |
| BBORBIT | false | the closed orbit is modified by beam-beam kicks |
| SYMPL | true | all element matrices are symplectified in Twiss |
| TWISS PRINT | true | controls whether the twiss command produces output |
| THREADER | false | enables the threader for closed orbit finding in Twiss (see Twiss module) |

#### 4.6 EXEC (p. 44)

A statement preceded by a label is stored when parsed and executed, and can be executed again with `EXEC, label;`. The executed statement may call another EXEC. The main use is executing a MACRO.

```
tw: TWISS, FILE, SAVE; ! first execution of TWISS
...
EXEC, tw; ! second execution of the same TWISS command
```

#### 4.7 SET (p. 45-46)

Two forms:

```
SET, FORMAT=string {, string} ;
SET, SEQUENCE=string;
```

Form 1 defines the output formats used by SAVE, SHOW, VALUE and TABLE. Formats can be given in any order and stay valid until replaced. They follow C convention, in double quotes:
- `nd`: integers, field width n.
- `n.mf`, `n.mg` or `n.me`: floats, field width n, precision m.
- `ns`: strings, field width n.
Default is right adjusted, a `-` gives left adjusted. Default formats: `"10d"`, `"18.10g"`, `"-18s"`.

```
SET, FORMAT="12d", "-18.5e", "25s";
set, format="22.14e";        ! changes only the float format
set, format="s","d","g";     ! all formats automatic, C conventions
```

Form 2 selects the current sequence without USE (USE would return to a bare lattice without errors). It only works if the sequence was previously activated with USE; otherwise a warning is issued and the current sequence is unchanged. Useful for commands without a sequence argument, such as EMIT or IBS (p. 46).

#### 4.8 SYSTEM (p. 46)

`SYSTEM, "string";` passes the quoted string to the operating system. Quotes are stripped, return status is not checked. Not portable across systems.

```
SYSTEM, "ln -s /afs/cern.ch/user/j/joe/input shortname";
```

#### 4.9 TITLE (p. 46)

`TITLE, "string";` defines a title inserted in table outputs and plots.

#### 4.10 USE (p. 46-47)

MAD-X operates on beamlines that must be loaded and expanded in memory before other commands can run.

```
USE, SEQUENCE=sequence name, PERIOD=sequence name,
     RANGE=range,
     SURVEY=logical;
```

| attribute | meaning |
|---|---|
| SEQUENCE | name of the sequence to be loaded and expanded |
| PERIOD | alias of SEQUENCE kept for MAD-8 compatibility; specify only one of them |
| RANGE | restricts loading and expansion to the specified part of the sequence |
| SURVEY | plug the survey data into the sequence element nodes on the first pass (see SURVEY) |

Reloading a sequence with USE reloads a bare sequence: any ERROR or orbit correction assigned to the sequence is discarded. `SET, SEQUENCE=...` selects a sequence without this side effect (p. 47). USE without a prior BEAM command is a fatal error (p. 58).

#### 4.11 SELECT (p. 47-49)

Selection applies to subsequent commands.

```
SELECT, FLAG=string, RANGE=string, CLASS=string, PATTERN=string,
        SEQUENCE=string, FULL=logical, CLEAR=logical,
        COLUMN=string{,string}, SLICE=integer, THICK=logical,
        STEP=real, AT={real, ...};
```

| attribute | meaning | page |
|---|---|---|
| FLAG | applicability of the SELECT. One of: SEQEDIT (elements for the SEQEDIT module); ERROR (error assignment module); MAKETHIN (MAKETHIN command, converts sequence to thin elements); SECTORMAP (SECTORMAP output file of TWISS); SAVE (SAVE command); INTERPOLATE (interpolation points for TWISS); or a table name such as twiss, track (rows and columns to be written are selected) | 47 |
| RANGE | range of elements, as in section 12.1 | 47 |
| CLASS | class of elements, as in section 12.2 | 47 |
| PATTERN | regular expression for element names, as in section 2.16 | 48 |
| SEQUENCE | name of the sequence to which the selection is applied | 48 |
| FULL | select ALL positions in the sequence for the flag. For FLAG=TWISS includes all standard TWISS table columns, so `SELECT, FLAG=twiss, COLUMN= name, s, betx, ..., var1;` equals `SELECT, FLAG=twiss, FULL, COLUMN= var1;`. FULL=true is the default for the MAKETHIN flag and for tables: `SELECT, FLAG=makethin;` equals `SELECT, FLAG=makethin, FULL;` | 48 |
| CLEAR | deselect ALL positions for the flag | 48 |
| COLUMN | only for tables: list of columns written to the TFS file. The special `_name` argument is the element name | 48 |
| SLICE | number of slices into which the selected elements are cut; only used by MAKETHIN and FLAG=INTERPOLATE (default 1) | 48 |
| THICK | logical: selected elements are treated as thick by MAKETHIN. Applies so far only to QUADRUPOLEs and BENDs, for which thick maps were derived | 48 |
| STEP | output intermediate values every STEP meters in the TWISS command | 48 |
| AT | manual interpolation points for TWISS, as a fraction of the node length (0.5 = centre of the element) | 48 |

Composition rules (p. 48): criteria within one SELECT statement are ANDed. Criteria on different SELECT statements are ORed. A selection for a flag stays valid until a SELECT with CLEAR for the same flag. Good practice is to clear first:

```
SELECT, FLAG=twiss, CLEAR;
SELECT, FLAG=twiss, CLASS=MQ;
SELECT, FLAG=twiss, RANGE=MQ[5]/MQ[7];
...
```

Examples (p. 49):

```
SELECT, FLAG = ERROR, CLASS = quadrupole, RANGE = mb[1]/mb[5];
SELECT, FLAG = ERROR, PATTERN = "^mqw.*";
```
selects all quadrupoles in the range mb[1] to mb[5], and all elements (in the whole sequence) with name starting with "mqw", for the ERROR module. (The caret appears as a modifier-letter circumflex in the PDF text.)

```
SELECT, FLAG=SAVE, CLASS=variable, PATTERN="abc.*";
SAVE, FILE=mysave;
```
saves all variables containing "abc" in their name, but not elements with "abc" in their names, since the class "variable" does not exist for elements.

```
sig1 := sqrt(beam->ex*table(twiss,betx));
SELECT, FLAG=twiss, COLUMN= name, s, betx, ..., sig1; ! or equivalently
SELECT, FLAG=twiss, FULL, COLUMN= sig1; ! default columns + new
```
writes the current value of `sig1` into the TWISS table each time a new line is added. The PLOT command also accepts the new variable.

#### 4.12 ADD2EXPR (p. 49)

`ADD2EXPR, var=string, expr=string` adds a term to an already defined deferred expression.

```
a := b + c; add2expr, var=a, expr=-d; show, a; a := b + c - d;
```

### Chapter 5. File Handling Statements (p. 50-52)

File names given as attribute values must be explicit names without wildcards, because the strings are not passed to the operating system for evaluation (p. 50).

| command | syntax | meaning | page |
|---|---|---|---|
| ASSIGN | `ASSIGN, ECHO="filename", TRUNCATE;` | filename is an output file or the string `terminal`. Switches the echo stream to a file or back to the terminal, only for VALUE, SHOW and PRINT. TRUNCATE: truncate the file when opened (ignored for terminal) | 50 |
| CALL | `CALL, FILE="filename";` | reads the input file until RETURN or end of file. Called files may contain CALL to any depth | 50 |
| CHDIR | `CHDIR, DIR="path/to/folder";` | changes the working directory, relative or absolute | 50 |
| RETURN | `RETURN;` | ends reading from a called file. In the standard input file it ends the program | 50 |
| PRINT | `PRINT, TEXT="string";` | prints the text to the current output file (see ASSIGN). Text can be edited with a macro statement | 50 |
| PRINTF | `PRINTF, TEXT="string", VALUE= expr,expr;` | prints numerical values, formatted per the format string in TEXT | 51 |
| RENAMEFILE | `RENAMEFILE, FILE="filename", TO="new filename";` | renames a file; more portable than `SYSTEM("mv filename new filename")` | 51 |
| COPYFILE | `COPYFILE, FILE="filename", TO="new filename", APPEND=logical;` | copies a file. APPEND=true appends the content to the end of the target; default APPEND=false replaces the target. More portable than `SYSTEM("copy /y ...")` | 51-52 |
| REMOVEFILE | `REMOVEFILE, FILE="filename";` | removes a file; more portable than `SYSTEM("rm filename")` | 52 |

PRINTF details (p. 51): the format can use numeric C or MAD-X specifiers for doubles. Integer and string formats are not supported (approximate integers with `%g`; strings via MACRO substitution containing a PRINT). Maximum 100 values per statement. If there are more specifiers than values, undefined values are printed for the missing ones. If there are fewer specifiers than values, the extra values are ignored. A percent sign is printed with `%%`. PRINT and PRINTF output cannot be read back by MAD-X; use VALUE or TFS tables for that. Example:

```
a = 1.2; b = 3.4/0.3; c := 0.8*a/b;
PRINTF,TEXT="String with floats a=%f, b=%.3g, text and MAD float c=%F;",
       VALUE = a,b,c;
PRINTF,TEXT="More specifiers than values: %f, %.3g, %F", VALUE = a,b;
PRINTF,TEXT="More values than specifiers: %f, %.3g",       VALUE = a,b,c;
```
output:
```
String with floats a=1.200000, b=11.3, text and MAD float c= 0.08470588235;
More specifiers than values: 1.200000, 11.3,   6.953222976e-310
More values than specifiers: 1.200000, 11.3
```

### Chapter 6. Table Handling Statements (p. 53-57)

| command | syntax | meaning | page |
|---|---|---|---|
| CREATE | `CREATE, TABLE=tabname, COLUMN= var{, var} {, _name} ;` | creates an empty table with the listed variables as columns; fill later and write in TFS format. The special `_name` adds the element name at that column | 53 |
| DELETE | `DELETE, SEQUENCE=seqname, TABLE=tabname;` | deletes a sequence or a table from memory. Sequence deletion does not affect other sequences sharing elements | 53 |
| READTABLE | `READTABLE, FILE="filename", TABLE=tabname;` | reads a TFS file into memory as table tabname. If TABLE is omitted, uses the name in the TFS information section. The table can be accessed, plotted, changed and written again | 53 |
| READMYTABLE | `READMYTABLE, FILE="filename", TABLE=tabname;` | deprecated alias of READTABLE | 53 |
| WRITE | `WRITE, TABLE=tabname, FILE="filename";` | writes the table; only rows and columns selected by a preceding `SELECT, FLAG=table,...;` are written. With no SELECT for the table only the header is written. If FILE is omitted, writes to standard output | 53 |

Row number convention (SETVARS, SETVARS LIN, SETVARS KNOB, FILL, SHRINK): negative row numbers count from the last row (-1 = last row, -2 = penultimate). Out-of-range access (row greater than nrow, row lower than -nrow, or row = 0 where illegal) gives a "row out of bound" message and nothing is set (p. 54-57). The current number of rows is `TABLE(tablename, TABLELENGTH)` (p. 56).

#### 6.6 SETVARS (p. 54)

`SETVARS, TABLE=tabname, ROW=integer;` sets variables from the values in a row of a table.

| attribute | default |
|---|---|
| TABLE | none |
| ROW | -1 |

#### 6.7 SETVARS LIN (p. 54-55)

`SETVARS LIN, TABLE=tabname, ROW1=integer, ROW2=integer, PARAM=string;` sets variables by linear interpolation or extrapolation between two rows.

| attribute | meaning | default |
|---|---|---|
| TABLE | table name | none |
| ROW1 | first row for interpolation | 0 |
| ROW2 | second row for interpolation | 0 |
| PARAM | string with the interpolation factor, or name of a variable or expression holding it. Outside [0, 1] the result is linear extrapolation | "interp" (itself 0.0 when evaluated) |

MAD-X builds internally a deferred expression that is evaluated immediately:

$$\text{value} := \text{value}(\text{row1})\,(1-\text{param}) + \text{value}(\text{row2})\,\text{param}$$

Both the expression and its value are available through SHOW and VALUE. For string values (element name or keyword) the result is the string in ROW1. Example (centre of each element from a TWISS table that gives positions at element ends), p. 55:

```
len = table(twiss,tablelength);
interpolate = 0.5;
i = 2;
WHILE (i < len) {
      SETVARS LIN, TABLE=twiss, ROW1=i-1, ROW2=i, PARAM=interpolate;
      ! now variables are interpolated at the center of the elements.
      ! in particular S holds the position of the center of the element.
      SHOW, s; VALUE, s;
      ...
      i = i + 1; };
```

#### 6.8 SETVARS KNOB (p. 55)

`SETVARS KNOB, TABLE=tabname, ROW=integer, KNOB=knobname;` creates or manipulates the expression of the variables by adding a term `+ val * knob`, with val from the table row and knob from the command.

| attribute | meaning | default |
|---|---|---|
| TABLE | table name | none |
| ROW | row with the values | -1 |
| KNOB | name of the knob | none |
| NOAPPEND | when true, the term replaces the existing value or expression instead of being appended | (not stated) |

#### 6.9 SETVARS CONST (p. 55-56)

`SETVARS CONST, TABLE=tabname, CONST=value;` sets the variables to a constant.

| attribute | meaning | default |
|---|---|---|
| TABLE | table name | none |
| CONST | value used to set the variables | 0 |

#### 6.10 FILL (p. 56)

`FILL, TABLE=tabname, ROW=integer;` fills a row of a table with the current values of all declared column variables. The table must exist (CREATE). Written to file in TFS format afterwards.

| attribute | meaning | default |
|---|---|---|
| TABLE | table to fill | none |
| ROW | row to fill. ROW=0 or ROW=nrow+1 adds a row at the end and fills it. Row greater than nrow+1 or lower than -nrow gives "row out of bound" | 0 |

#### 6.11 FILL KNOB (p. 56-57)

`FILL KNOB, TABLE=tabname, ROW=integer, KNOB=knobname, SCALE=scaling;` fills a row with the variation (times the scaling factor) of all declared column variables when the knob value changes by 1.

| attribute | meaning | default |
|---|---|---|
| TABLE | table to fill (must exist) | none |
| ROW | row to fill; ROW=0 or nrow+1 appends | 0 |
| KNOB | variable that is varied to compute the values | none |
| SCALE | scaling factor applied to all variations | (not stated) |

#### 6.12 SHRINK (p. 57)

`SHRINK, TABLE=tabname, ROW=integer;` removes rows at the end of a table. The table must exist (created and filled, or read with READTABLE).

| attribute | meaning | default |
|---|---|---|
| TABLE | table to shrink | none |
| ROW | number of the last row to keep; all later rows are removed. Negative: -1 removes the last row, -2 the last two rows, etc. | -1 |

### Chapter 7. Beam Handling Statements (p. 58-63)

Many commands need beam quantities. MAD-X stops with a fatal error if a sequence is expanded with USE and no BEAM command was issued before (p. 58).

#### 7.1 BEAM (p. 58-61)

```
BEAM, PARTICLE=string, MASS=real, CHARGE=real,
      ENERGY=real, PC=real, GAMMA=real, BETA=real, BRHO=real,
      EX=real, EXN=real, EY=real, EYN=real,
      ET=real, SIGT=real, SIGE=real,
      KBUNCH=integer, NPART=real, BCURRENT=real,
      BUNCHED=logical, RADIATE=logical, BV=integer,
      SEQUENCE=string;
```

Attribute table (all from p. 58-60):

| attribute | type | default | unit | meaning |
|---|---|---|---|---|
| PARTICLE | string | POSITRON | | name of the particles; see list below |
| MASS | real | $m_e \approx 0.511\times10^{-3}$ | GeV | rest mass. Zero mass is not allowed |
| CHARGE | real | 1 | units of proton charge $q_p$ | zero charge is not allowed |
| ENERGY | real | 1 | GeV | TOTAL energy per particle. If given, it must be greater than the rest mass |
| PC | real | (derived) | GeV | momentum times speed of light. If given, must be greater than zero |
| GAMMA | real | (derived) | 1 | $\gamma = E/(m_0c^2)$; ENERGY/MASS. Must be greater than one |
| BETA | real | (derived) | 1 | $v/c$. Must be strictly less than one |
| BRHO | real | (derived) | T m | magnetic rigidity |
| EX | real | 1 | m | horizontal emittance $\epsilon_x$ |
| EY | real | 1 | m | vertical emittance $\epsilon_y$ |
| ET | real | 1 | m | longitudinal emittance $\epsilon_t$ |
| EXN | real | (derived) | m | normalised horizontal emittance |
| EYN | real | (derived) | m | normalised vertical emittance |
| SIGT | real | | m | bunch length $c\,\sigma_t$ |
| SIGE | real | | 1 | relative energy spread $\sigma_E/E$ |
| KBUNCH | integer | 1 | | number of particle bunches in the machine |
| NPART | real | 0 | | number of particles per bunch |
| BCURRENT | real | 0 | A | bunch current |
| BUNCHED | logical | TRUE (Table 7.1) | | if set, the beam is treated as bunched whenever this makes sense |
| RADIATE | logical | FALSE (Table 7.1) | | if set, synchrotron radiation is considered in all dipole magnets |
| BV | integer | +1 | | direction of particle movement in a beam line, +1 or -1 (section 7.4) |
| SEQUENCE | string | (default beam) | | attaches the beam to the named sequence. If omitted, the command refers to the default beam, which is always present; sequences without an attached beam use the default beam. When updating a beam that belongs to a sequence, the sequence name must always be given |

Particles known to MAD-X (rest mass and charge set directly) (p. 58):

| PARTICLE | MASS | CHARGE |
|---|---|---|
| POSITRON | $m_e$ | 1 |
| ELECTRON | $m_e$ | -1 |
| PROTON | $m_p$ | 1 |
| ANTIPROTON | $m_p$ | -1 |
| POSMUON | $m_\mu$ | 1 |
| NEGMUON | $m_\mu$ | -1 |
| ION | $u$ (atomic mass unit) | 1 |

Precedence for particle (p. 58): `particle -> (mass+charge)`. If the particle name is recognized, MASS and CHARGE in the same BEAM command are ignored. For other names (ions) any combination of name, mass and charge can be given independently.

Relations between ENERGY, PC, GAMMA, BETA, BRHO (p. 59):
- ENERGY: total energy in GeV, must exceed the rest mass. Default 1 GeV.
- GAMMA is defined as $\gamma = E/(m_0 c^2) = \text{ENERGY}/\text{MASS}$.
- BRHO is defined as

$$B\rho = \frac{P}{|q|} = \frac{\text{PC}}{|\text{CHARGE}|\; c \;\cdot 10^{-9}}$$

with PC in GeV, $c$ in m/s and $B\rho$ in T m. (The source writes `BRHO= P/abs(q) = PC / ( abs(CHARGE) * c * 1.e-9)`.)
- Precedence among the five: `energy -> pc -> gamma -> beta -> brho`. Only the first one that is given is used to define the energy; the others are computed from it.
- If the rest mass is changed after the energy was set (separate BEAM commands), the energy is left unchanged and PC and GAMMA are recalculated (p. 59).

Note (not in source): kinetic energy is not an attribute of BEAM. For protons at kinetic energy $T$, the total energy is ENERGY $= T + m_p$ with $m_p = 0.938272046$ GeV as printed by the VALUE example (p. 44). For $T = 0.8$ GeV, ENERGY = 1.738272046 GeV; for $T = 8$ GeV, ENERGY = 8.938272046 GeV. These follow from the source's statement that ENERGY is total energy. Also from the source's definitions: $\text{PC} = \sqrt{\text{ENERGY}^2 - \text{MASS}^2}$ (standard relation, not printed on these pages), and $B\rho\,[\text{T m}] = \text{PC}\,[\text{GeV}] / 0.299792458$ for charge 1 (follows from the BRHO formula above).

Emittances (p. 59):
- Normalised emittances (one-sigma definition, current versions):

$$\epsilon_{xn} = \sqrt{\gamma^2-1}\;\epsilon_x = \beta\gamma\,\epsilon_x,\qquad \epsilon_{yn} = \sqrt{\gamma^2-1}\;\epsilon_y = \beta\gamma\,\epsilon_y$$

in m. Precedence: `ex -> exn`, `ey -> eyn` (EX takes priority over EXN).
- Up to version 5.02.04 the normalised emittance was the 2-sigma geometric emittance, $\epsilon_n = 4\sqrt{\gamma^2-1}\,\epsilon = 4\beta\gamma\,\epsilon$. The standard one-sigma definition is now used across all MAD-X modules (p. 59).
- Longitudinal emittance precedence (as printed): ET takes priority over (SIGT and SIGE); (SIGT and SIGE) give ET; SIGT alone gives (ET and SIGE); SIGE alone gives (ET and SIGT). If ET is defined it overrides any SIGT and SIGE set (p. 59).

Synchrotron tune relations (p. 59-60). Some commands compute the synchrotron tune $Q_s$ from the RF cavity settings. If $Q_s \neq 0$, the relative energy spread and bunch length are computed as

$$\frac{\sigma_E}{p_0 c} = \sqrt{\epsilon_t\,\frac{2\pi Q_s}{\eta\,C}} \tag{7.1}$$

$$c\,\sigma_t = \sqrt{\epsilon_t\,\frac{\eta\,C}{2\pi Q_s}} \tag{7.2}$$

$$\eta = \frac{1}{\gamma^2} - \frac{1}{\gamma_t^2} \tag{7.3}$$

where $C$ is the machine circumference (m), $\epsilon_t$ the longitudinal emittance (m), $Q_s$ the synchrotron tune, $\eta$ the phase slip factor. Sign convention: $\eta = 1/\gamma^2 - 1/\gamma_t^2$, so $\eta<0$ above transition and $\eta>0$ below; $\gamma_t$ is taken as real. (The sign remark is a consequence of eq. 7.3, not text from the source.)

Order and precedence, as processed internally by BEAM (left to right = higher to lower priority) (p. 60):

```
particle -> (mass+charge)
energy -> pc -> gamma -> beta -> brho
ex -> exn
ey -> eyn
current -> npart
```

Warning (p. 60): a BEAM command replaces only the attributes explicitly mentioned and may compute others according to the precedence rules, but it does NOT return unmentioned attributes to defaults. Use RESBEAM to reset to defaults.

Additional beam-block variables (computed by modules, not settable through BEAM) (p. 60-61):

| variable | meaning | unit |
|---|---|---|
| CIRC | total length or circumference of the machine | m |
| FREQ0 | revolution frequency | MHz |
| DTBYDS | phase slip factor | |
| DELTAP | momentum deviation | |
| ALFA | momentum compaction factor | |
| U0 | radiation loss per turn | GeV |
| QS | synchrotron tune | 1 |
| ARAD | classical particle radius | m |
| PDAMP | damping partition numbers; default 1, 1, 2 | |
| N1MIN | minimum available aperture, set by the APERTURE module | |

#### 7.2 RESBEAM (p. 61)

`RESBEAM, SEQUENCE=string;` resets the beam of the named sequence, or the default beam if no sequence is given, to defaults.

Table 7.1: Default Beam Data (p. 61)

| attribute | value | unit |
|---|---|---|
| PARTICLE | POSITRON | |
| ENERGY | 1 | GeV |
| EX | 1 | rad.m (as printed) |
| EY | 1 | rad.m (as printed) |
| ET | 1 | rad.m (as printed) |
| KBUNCH | 1 | |
| NPART | 0 | |
| BCURRENT | 0 | A |
| BUNCHED | TRUE | |
| RADIATE | FALSE | |

(The BEAM attribute text on p. 59 gives the emittance unit as m, Table 7.1 gives rad.m. Both are printed.)

#### 7.3 Referring to BEAM data attributes (p. 61-62)

Expressions refer to the beam data block with `BEAM->attribute-name` (default beam) or `BEAM%sequence-name->attribute-name` (beam of a sequence). Read example: `value, beam%lhcb2->bv;`. Store example: `beam->charge=-1;`. Storing this way does NOT update dependent variables, and the source advises strongly against setting BEAM parameters this way (p. 62). Current values: `SHOW, BEAM;` or `SHOW, BEAM%sequence-name;`.

Example (p. 62):

```
! select electrons, set energy and emittances
BEAM, PARTICLE=ELECTRON, ENERGY=50, EX=1.E-6, EY=1.E-8, SIGE=1.E-3;
...
! turn on synchrotron radiation
BEAM, RADIATE;
...
! reset all values to their defaults,
! ie positrons, energy = 1GeV, default emittances, no radiation...
RESBEAM;
...
! select new emittances
BEAM, EX=2.E-5, EY=3.E-7, SIGE=4.E-3;
```

#### 7.4 BV FLAG (p. 62-63)

Reversing the direction of a particle in a magnetic field, with charge constant, flips the sign of $\vec V\times\vec B$. This is equivalent to flipping the field but not the direction. Depending on the symmetry of the field under a 180 degree rotation about the vertical axis, the gradient (and the strength sign) changes: normal quadrupoles, skew sextupoles, normal octupoles etc. change sign; skew quadrupoles, normal sextupoles, skew octupoles etc. are invariant. In the current implementation the sign change shows in TWISS tables but not in ERROR tables (p. 62).

LHC usage (p. 62-63): all LHC element properties are defined as if for a clockwise proton beam; for that direction (LHC Beam 1) BV is positive. A beam of the same charge in the opposite direction (Beam 2) uses negative BV.

```
BEAM, SEQUENCE=lhcb1, PARTICLE=proton, PC=450, BV = +1;

BEAM, SEQUENCE=lhcb2, PARTICLE=proton, PC=450, BV = -1;
```

For LHC Beam 4 (mirror of Beam 2, separate sequence file, lattice defined counter-clockwise) BV is positive:

```
BEAM, SEQUENCE=lhcb2, PARTICLE=proton, PC=450, BV = +1;
```

Relations for LHC (p. 63): LHCB2 and LHCB4 have opposite (D)X orbit in TWISS and ERROR. For anti-symmetric common-aperture magnets (K0SL, K1L, K2SL, K3L, K4SL, K5L ...): LHCB4 circuits are implemented with "-" in the sequence so circuit values can be identical for all beams; LHCB2 and LHCB4 have the same sign KNL/KNSL in TWISS but opposite in ERROR; LHCB1 and LHCB2 have opposite sign KNL/KNSL in TWISS but the same in ERROR. For other common magnets all beams have the same signs.

### Chapter 8. Sequence Editor (p. 64-69)

Edits an existing sequence: move the start of a circular machine, invert the order, insert elements singly or in groups, remove or replace elements or classes, flatten (replace inserted sub-sequences by their elements). Good practice: end a SEQEDIT with FLATTEN to ensure a fully operational sequence; needed for SAVE of shared sequences and for MAD-8 format output (p. 64).

#### 8.1 SEQEDIT (p. 64)

`SEQEDIT, SEQUENCE=string;` The only attribute is the sequence name. The edit acts on the sequence as written by the user, before USE expansion. After the edit the sequence must be expanded again with USE as needed.

#### 8.2 FLATTEN (p. 64-65)

`FLATTEN;` takes no argument. Resolves nested sub-sequences recursively into a simple list of elements, and resolves each element position to a single value relative to the start of the sequence (updates AT, discards the user expression). Recommended at the start and end of an edit:

```
SEQEDIT, SEQUENCE=name;
         FLATTEN;
         ...commands to edit the named sequence...
         FLATTEN;
ENDEDIT;
```

#### 8.3 CYCLE (p. 65)

`CYCLE, START=string;` makes the sequence start at the named location. The element named by START must be a marker. If the used sequence contains a shared sequence, use FLATTEN before CYCLE.

```
FLATTEN;
CYCLE, START=place;
```
FLATTEN inserts another marker before the start location, named from the sequence being edited, the start location name, and the string `_P_` (the underscores are rendered as spaces in the PDF text: "followed by the start location name and the string ' P '").

#### 8.4 REFLECT (p. 65)

`REFLECT;` inverts the order of the elements, starting from the last. If shared sequences are inside the USEd sequence, use FLATTEN first (or reflect each shared sequence first).

```
FLATTEN;
REFLECT;
```

#### 8.5 INSTALL (p. 65-66)

```
INSTALL, ELEMENT=string, CLASS=string,
         AT=real, FROM={string|SELECTED}, LAST={true|false};
```

| attribute | meaning |
|---|---|
| ELEMENT | name of the element to insert (mandatory) |
| CLASS | class of the new element |
| AT | position of insertion; relative to the sequence start if no FROM, otherwise relative to the position given by FROM |
| FROM | either a place (name plus occurrence count of an existing element, e.g. `mb[15]`, `mq.a..i1..4`) or the string SELECTED. With SELECTED, an element of the given type is inserted behind all elements currently selected by SELECT commands of the form `SELECT, FLAG=seqedit, CLASS=.., PATTERN=.., RANGE=..;` |
| LAST | if one or more elements are at the same location, the new element goes after the last one unless LAST is FALSE |

Note: no element definition can occur inside a SEQEDIT ... ENDEDIT block (p. 66). Define elements before SEQEDIT.

#### 8.6 MOVE (p. 66)

```
MOVE, ELEMENT={string|SELECTED}, BY=real, TO=real, FROM=string, LAST={true|false};
```

| attribute | meaning |
|---|---|
| ELEMENT | existing element to move, or SELECTED (all elements from existing SELECT commands; then BY must be given) |
| BY | distance to move; no TO or FROM attributes should be given in this case |
| TO | target position; relative to the sequence start if no FROM, otherwise relative to FROM |
| FROM | place in the sequence to which the position refers |
| LAST | as for INSTALL |

#### 8.7 REMOVE (p. 66)

`REMOVE, ELEMENT={string|SELECTED};` removes the named element(s); SELECTED removes all elements previously selected. Warning: MAD-X expects some special markers in a beam line; it is dangerous to remove all markers. The START marker and markers added by CYCLE must never be removed.

#### 8.8 REPLACE (p. 66-67)

`REPLACE, ELEMENT={string|SELECTED}, BY=string;` ELEMENT names the elements to replace (or SELECTED); BY names the replacing elements.

#### 8.9 EXTRACT (p. 67)

```
EXTRACT, SEQUENCE=string, FROM=string, TO=string,
         NEWNAME=string;
```

| attribute | meaning |
|---|---|
| SEQUENCE | existing sequence to extract from |
| FROM | element that becomes the first element of the new sequence |
| TO | element that becomes the last element |
| NEWNAME | name of the extracted sequence |

The extracted sequence is declared SHAREd, so it can be combined e.g. into the cycled original sequence. The FROM element must be located before the TO element or MAD-X fails with a fatal error. For circular sequences, CYCLE the original with START at the FROM element first.

#### 8.10 ENDEDIT (p. 67)

`ENDEDIT;` closes the editing environment. Nodes are renumbered according to their occurrence.

#### 8.11 SAVE (p. 67-69)

```
SAVE, SEQUENCE=string,string, FILE=filename,
      BEAM=logical, BARE=logical, MAD8=logical,
      NOEXPR=logical, NEWNAME=string;
```

(CSAVE is listed in the parameter list but not in the syntax line.)

| attribute | meaning | default |
|---|---|---|
| SEQUENCE | sequences to save, comma separated. If omitted, all known sequences are saved; the source strongly advises always naming them (internal inconsistencies can give spurious entries) | all |
| FILE | output file name | "save" |
| BEAM | save all beams linked to the sequences at the top of the file | (not stated) |
| BARE | save only the sequence, without element definitions or beam information. Allows re-reading a sequence that would otherwise stop the program; useful to turn a LINE into a SEQUENCE for SEQEDIT | (not stated) |
| MAD8 | save in MAD-8 input format | (not stated) |
| NOEXPR | save values instead of expressions (expressions are evaluated before saving). Use with care, not deeply checked. Does not apply when saving sequences in MAD-8 format | (not stated) |
| NEWNAME | name for the saved sequence, overriding the original | (not stated) |
| CSAVE | save the strengths of the corrector magnets used for orbit correction | (not stated) |

Any number of `SELECT, FLAG=save, ...` may precede SAVE; names of elements, variables and sequences must match the pattern(s), and elements must be of the given class(es). Output precision follows `SET, FORMAT...`. With BARE=false the saved sequence can contain redundant element definitions (once as `label: type...` and again in the sequence as `label: type, at=...`); MAD-X flags this as an implicit element redefinition, ignores it, and issues a warning (p. 68).

Example (p. 68-69):

```
tl3: LINE = ( ldl6, qtl301, mqn, qtl301, ldl7, qtl302,
                            mqn, qtl302, ldl8, ison);
dltl3: LINE=(delay, tl3);

Use, period=dltl3;

Save, sequence=dltl3, file=t1, bare; // only sequence is saved

Call, file=t1; // sequence is read in and is now a "real" sequence
// if the two preceding lines are suppressed, seqedit will print a warning
// and else do nothing

Use, period=dltl3;

Twiss, save, betx=bxa, alfx=alfxa, bety=bya, alfy=alfya;

Plot, vaxis=betx, bety, haxis=s, colour:=100;

SEQEDIT, SEQUENCE=dltl3;
  remove,element=cx.bhe0330;
  remove,element=cd.bhe0330;
ENDEDIT;

Use, period=dltl3;
Twiss, save, betx=bxa, alfx=alfxa, bety=bya, alfy=alfya;
```

#### 8.12 DUMPSEQU (p. 69)

`DUMPSEQU, SEQUENCE=string, LEVEL=integer;` debug statement. SEQUENCE is an already expanded (USEd) sequence. LEVEL controls the detail:

| LEVEL | output |
|---|---|
| = 0 | only the cumulative node length = sequence length |
| > 0 | all node (element) names except drifts |
| > 2 | all nodes with their attached parameters |
| > 3 | all nodes, and their elements with all parameters |

### Chapter 9. Save state (p. 70)

`SAVE STATE` saves the sequence, beam information, errors and macros in one command, and creates a MAD-X file to load them. Files go to a separate folder in hexadecimal format (no information lost).

```
SAVE STATE, SEQUENCE=string,string, FILE=filenames,
            BEAM=logical, FOLDER=foldername, csave=logical ;
```

| attribute | meaning | default |
|---|---|---|
| SEQUENCE | sequences to save, comma separated; if omitted all are saved (explicit names strongly advised, same reason as SAVE) | all |
| FILE | beginning of the output file names | "save" |
| BEAM | save all beams linked to the sequences at the top of the output file | TRUE |
| FOLDER | folder where files are saved | "save state" |
| CSAVE | save the strengths of corrector magnets used for orbit correction | TRUE |

## Design recipes and rules

1. Beam definition for the Booster in MAD-X (follows from the BEAM rules, pp. 58-60). Set `PARTICLE=PROTON` explicitly (default is POSITRON, p. 58). Give exactly one of ENERGY, PC, GAMMA, BETA, BRHO; ENERGY wins if several are given. ENERGY is the total energy, so a kinetic energy $T$ must be entered as ENERGY $= T + m_p$ (Note not in source: with $m_p = 0.938272046$ GeV, p. 44).
2. A BEAM command must precede USE, otherwise MAD-X stops (p. 58).
3. To change the energy of an existing beam, issue another BEAM with the new ENERGY (or PC); unmentioned attributes are kept, derived ones are recomputed (p. 60). Use RESBEAM to return to defaults (p. 61). Setting `beam->energy=...` directly does not update PC, GAMMA, BRHO and is discouraged (p. 62).
4. Use `SET, SEQUENCE=name;` instead of a second USE when errors or corrections must be kept (p. 47).
5. Sequence edits: SEQEDIT, SEQUENCE=name; FLATTEN; (edits: CYCLE, REFLECT, INSTALL, MOVE, REMOVE, REPLACE); FLATTEN; ENDEDIT; then USE again (pp. 64-65). Define elements before SEQEDIT (p. 66). CYCLE needs a marker as START (p. 65).
6. To export a lattice with fixed numbers use `SAVE, SEQUENCE=name, FILE="file", NOEXPR;` and name the sequence explicitly (p. 68).
7. Control the table output of TWISS with `SELECT, FLAG=twiss, CLEAR;` followed by `SELECT, FLAG=twiss, COLUMN=...;` (pp. 48-49).
8. For scans, use MACRO with EXEC and WHILE; pass integers by `$variable` (pp. 41-42).

## Relevance to the Booster replacement design

Requirement numbers from master_prompt.txt:

- 1 to 4, 7 to 10 (geometry, fields, spacing, RF space, injection straight, tunnel, beta functions): not covered by this part. The sequence editor (INSTALL, MOVE, REMOVE, REPLACE, CYCLE, pp. 65-67) is a tool to place or move elements, for example to add a straight-section element at a given position or to start the sequence at the injection straight.
- 3 (stable TWISS solution): the commands needed to run it cleanly are USE (p. 46), BEAM (p. 58), SELECT with COLUMN for TWISS table output (pp. 48-49), and OPTION flags such as TWISS PRINT (p. 45).
- 5 (protons from 0.8 GeV to 8 GeV): the BEAM relations between ENERGY, PC, GAMMA, BETA, BRHO are in section 7.1 (p. 59). ENERGY is total energy, so ENERGY = 1.738272046 GeV and 8.938272046 GeV for 0.8 and 8 GeV kinetic energy (arithmetic by the writer using pmass printed on p. 44). BRHO in T m is given by the formula on p. 59 and is the quantity that links the dipole field to the bend radius. Both energies can be run by re-issuing BEAM with a new ENERGY inside a WHILE loop or a MACRO (pp. 41, 60).
- 2 (dipole field below 1.4 T): BRHO from the BEAM command (p. 59) gives $B = B\rho/\rho$ for a chosen bend radius. The source does not state any magnet limit.
- 6 (no transition crossing): the source gives $\eta = 1/\gamma^2 - 1/\gamma_t^2$ (eq. 7.3, p. 60) and the beam variable ALFA (momentum compaction factor), DTBYDS (phase slip factor) and QS computed by modules (p. 60-61). Whether these are filled depends on the TWISS module (not in these pages).
- Scripting: WHILE/MACRO/EXEC (pp. 41-42, 44), VALUE/PRINTF for printing results (pp. 43-44, 51), TABLE commands CREATE/FILL/WRITE for collecting scan results in TFS tables (p. 53, 56).

Not applicable: the LHC examples of the BV flag (pp. 62-63) and the electron/radiation example (p. 62) do not apply to a proton booster; BV=+1 (default) is correct for a single circulating beam.

## Caveats

- The text layer prints OPTION flag names with spaces (e.g. "KEEP EXP MOVE", "TWISS PRINT"); the actual MAD-X syntax uses underscores in some of these names. The source row for MISSING FILE FATAL is cut off after "INTERA" (p. 45).
- Table 7.1 prints the emittance unit as "rad.m" and the BEAM attribute list prints "m"; both are given as printed.
- Defaults for PC, GAMMA, BETA, BRHO, EXN, EYN, SIGT, SIGE are not printed; they are derived from ENERGY (default 1 GeV) per the precedence rules. SCALE (FILL KNOB), NOAPPEND (SETVARS KNOB) and the SAVE flags BEAM, BARE, MAD8, NOEXPR, NEWNAME, CSAVE have no printed default except where listed.
- The page does not print an explicit equation for PC in terms of ENERGY and MASS; the relation noted above is the standard one and is marked as not from the source.
- The manual itself states typographical slips (for example "falg", "precedens", "logitudinal"); the content is unaffected.
- The `_P_` marker name in CYCLE and the `_name` column name appear with spaces instead of underscores in the text layer.

## References cited in the source

None in these pages that matter for lattice design. Cross-references inside the manual: section 12.1 (range selection), 12.2 (class selection), 2.16 (regular expressions), chapter 14 (sequence definition), APERTURE module, TWISS module (p. 45, 48, 59, 64).
