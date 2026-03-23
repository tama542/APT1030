name = input("Enter Students Name: ")
units = int(input("Number of registered units :"))

status = "Overload- Approval Required" if units > 7 else "Registration Accepted"

print("/n--- Final Summary---")
print(f"Student Name: {name}")
print(f"No of Units: {units}")
print(f"Status: {status}")
