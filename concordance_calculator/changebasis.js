      var out, debug, newb, algord, geomord;
      var fields = new Array();
      var knot = new Array();
      var newbasis = new Array();
      window.addEventListener("load", Init, false);

        knot[0] = "(3<sub>1</sub>)";
        knot[1] = "(4<sub>1</sub>)";
        knot[2] = "(5<sub>1</sub>)";
        knot[3] = "(5<sub>2</sub>)";
        knot[4] = "(6<sub>1</sub>)";
        knot[5] = "(6<sub>2</sub>)";
        knot[6] = "(6<sub>3</sub>)";
        knot[7] = "(7<sub>1</sub>)";
        knot[8] = "(7<sub>2</sub>)";
        knot[9] = "(7<sub>3</sub>)";
        knot[10] = "(7<sub>4</sub>)";
        knot[11] = "(7<sub>5</sub>)";
        knot[12] = "(7<sub>6</sub>)";
        knot[13] = "(7<sub>7</sub>)";
        knot[14] = "(8<sub>1</sub>)";
        knot[15] = "(8<sub>2</sub>)";
        knot[16] = "(8<sub>3</sub>)";
        knot[17] = "(8<sub>4</sub>)";
        knot[18] = "(8<sub>5</sub>)";
        knot[19] = "(8<sub>6</sub>)";
        knot[20] = "(8<sub>7</sub>)";
        knot[21] = "(8<sub>8</sub>)";
        knot[22] = "(8<sub>9</sub>)";
        knot[23] = "(8<sub>10</sub>)";
	knot[24] = "(8<sub>11</sub>)";
        knot[25] = "(8<sub>12</sub>)";
        knot[26] = "(8<sub>13</sub>)";
        knot[27] = "(8<sub>14</sub>)";
        knot[28] = "(8<sub>15</sub>)";
        knot[29] = "(8<sub>16</sub>)";
        knot[30] = "(8<sub>17</sub>)";
        knot[31] = "(8<sub>17</sub><sup>r</sup>)";
        knot[32] = "(8<sub>18</sub>)";
        knot[33] = "(8<sub>19</sub>)";
        knot[34] = "(8<sub>20</sub>)";
        knot[35] = "(8<sub>21</sub>)";
        knot[36] = "(9<sub>1</sub>)";
        knot[37] = "(9<sub>2</sub>)";
        knot[38] = "(9<sub>3</sub>)";
        knot[39] = "(9<sub>4</sub>)";
        knot[40] = "(9<sub>5</sub>)";
        knot[41] = "(9<sub>6</sub>)";
        knot[42] = "(9<sub>7</sub>)";
        knot[43] = "(9<sub>8</sub>)";
        knot[44] = "(9<sub>9</sub>)";
        knot[45] = "(9<sub>10</sub>)";
        knot[46] = "(9<sub>11</sub>)";
        knot[47] = "(9<sub>12</sub>)";
        knot[48] = "(9<sub>13</sub>)";
        knot[49] = "(9<sub>14</sub>)";
        knot[50] = "(9<sub>15</sub>)";
        knot[51] = "(9<sub>16</sub>)";
        knot[52] = "(9<sub>17</sub>)";
        knot[53] = "(9<sub>18</sub>)";
        knot[54] = "(9<sub>19</sub>)";
        knot[55] = "(9<sub>20</sub>)";
        knot[56] = "(9<sub>21</sub>)";
        knot[57] = "(9<sub>22</sub>)";
        knot[58] = "(9<sub>23</sub>)";
        knot[59] = "(9<sub>24</sub>)";
        knot[60] = "(9<sub>25</sub>)";
        knot[61] = "(9<sub>26</sub>)";
        knot[62] = "(9<sub>27</sub>)";
        knot[63] = "(9<sub>28</sub>)";
        knot[64] = "(9<sub>29</sub>)";
        knot[65] = "(9<sub>30</sub>)";
        knot[66] = "(9<sub>31</sub>)";
        knot[67] = "(9<sub>32</sub>)";
        knot[68] = "(9<sub>32</sub><sup>r</sup>)";
        knot[69] = "(9<sub>33</sub>)";
        knot[70] = "(9<sub>33</sub><sup>r</sup>)";
        knot[71] = "(9<sub>34</sub>)";
        knot[72] = "(9<sub>35</sub>)";
        knot[73] = "(9<sub>36</sub>)";
        knot[74] = "(9<sub>37</sub>)";
        knot[75] = "(9<sub>38</sub>)";
        knot[76] = "(9<sub>39</sub>)";
        knot[77] = "(9<sub>40</sub>)";
        knot[78] = "(9<sub>41</sub>)";
        knot[79] = "(9<sub>42</sub>)";
        knot[80] = "(9<sub>43</sub>)";
        knot[81] = "(9<sub>44</sub>)";
        knot[82] = "(9<sub>45</sub>)";
        knot[83] = "(9<sub>46</sub>)";
        knot[84] = "(9<sub>47</sub>)";
        knot[85] = "(9<sub>48</sub>)";
        knot[86] = "(9<sub>49</sub>)";

      function Init()
      {
        out = document.getElementById("output");
        debug = document.getElementById("debug");
	newb = document.getElementById("newbas");
	algord = document.getElementById("algorder");
	geomord = document.getElementById("geomorder");

	document.getElementById("b_compute").addEventListener("click", doCompute, false);
	document.getElementById("reset").addEventListener("click", doReset, false);
	// document.getElementById("b_compute").focus();
        for (var i = 1; i <= 87; ++i)
	    fields[i-1] = document.getElementById("FIELD-" + i);
      }

      function getValuesFromPage()
      {
 	var result = Array();
	for (var i = 0; i < 87; ++i)
          result[i] = (+fields[i].value);

	// debug.textContent = "Vector is: " + result;

	return result;
      }

      function doFindKnot()
      {
	  var myvector = getValuesFromPage();
	  var sum=0;
	  var i=-1;

	do 
	{
	  i++;
	  if ( myvector[i] != 0 )
	  {
	    if (myvector[i] == 1)
	    { sum = knot[i]; }
	    else if (myvector[i] == -1)
	    { sum = "-" + knot[i];}
	    else
	    { sum = myvector[i] + knot[i];}
	  }
	}
	while( myvector[i] == 0 && i < 86 )

	i++;

	for ( var j = i; j < 87; ++j )
	{
	  if ( myvector[j] != 0 )
	  { 
	    if ( myvector[j] == 1 )
	    { sum = sum + " + " + knot[j]; }
	    else if (myvector[j] == -1)
	    { sum = sum + " - " + knot[j]; }
	    else if (myvector[j] < -1)
	    { sum = sum + " - " + -myvector[j] + knot[j]; }
	    else
	    { sum = sum + " + " + myvector[j] + knot[j]; }
	  }
	}
	
	return sum;
      }

      function MatrixTimesVector(m, v)
      {
        var result = Array();

        for (var i = 0; i < m.length; ++i)
        {
          result[i] = 0;
          for (var j = 0; j < m[i].length; ++j)
	  {
            result[i] += m[i][j] * v[j];
	  }
        }
	return result;
      }

      function doCompute()
      {
        var myvector = getValuesFromPage();
	newbasis = MatrixTimesVector(TheMatrix, myvector);
        out.innerHTML = "Your knot is: " + doFindKnot();

	newb.innerHTML = doNewBasis() + ".";

	algord.textContent = "Algebraic order: " + doAlgOrder() ;

	geomord.textContent = "Geometric order: " + doGeomOrder() ;
      }

      function doReset()
      {
	for (var i = 0; i < 87; ++i)
          fields[i].value = "0";        
      }
