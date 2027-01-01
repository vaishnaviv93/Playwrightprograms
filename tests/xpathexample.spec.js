//Xpath
//1. Absolute xpath;2. Relative xpath
/*basic xpath syntax:
//tagname@(attribute and value in single quote);
//eg: input[@id='user-name']
xpath using AND syntax:
//tagname@(attribute and value in single quote) AND @another attribute and value in single quote
eg: input[@id='user-name' AND @name='user-name]
xpath using contains syntax:
//tagname[contains(@attribute and value in single quote)]
xpath using starts with syntax:
//tagname[starts-with(@attribute and value in single quote)]
xpath using text() syntax:
//tagname[text()='value of text']
egs of xpath syntaxs:
Basic Xpath
1.//tagname[@attribute='value']

//input[@id='user-name']


2.Xpath usin AND
//input[@id='user-name' and @name='user-name']

3.Xpath using Contains
//input[contains(@class,'submit-button')]

4.Xpath using starts-with
//input[starts-with(@class, 'input_error ')]

5.xpath using Text()
//div[text()='Swag Labs']
