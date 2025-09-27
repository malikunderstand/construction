<?php
if(isset($_POST['btn'])){
    $name = $_POST['name'];
    $name = $_POST['email'];
    $num = $_POST['num'];
    $desc = $_POST['desc'];
//create connection
$conn = mysqli_connect("localhost","root","","construction")or die('Connection Error');

//write insert query
$sql = "INSERT INTO contact(fname,email,num,message)
VALUES('{$name}','{$name}','{$num}','{$desc}')";

//execute query
$result = mysqli_query($conn,$sql)or die('Query Error');
if($result){
echo "<script>
alert('Thanks For Contact');
</script>";
}

}
?>