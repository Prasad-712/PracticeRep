import { Controller, FieldValues, FormProvider, useForm } from 'react-hook-form';
import './App.css';
import { Box, Button, FormControlLabel, InputBase, MenuItem, Paper, Radio, RadioGroup, Select, Typography } from '@mui/material';
import { yupResolver } from "@hookform/resolvers/yup";
import { useState } from 'react';
import Grid from "@mui/material/Grid";
import { inputStyle, sectionHeader } from './common-files/customStyle';
import { editFormSchema, initialValues } from './common-files/demo-model';

function App() {

    const methods = useForm({
        defaultValues: initialValues,
        resolver: yupResolver(editFormSchema),
    });

    const { control, handleSubmit } = methods;

    const onSubmit = (data: FieldValues) => {
        console.log("data==>", data);
    };

    const handleImage = (e: any) => {
        const file = e.target.files[0];
        if (file) {
            setPreview(URL.createObjectURL(file));
        }
    };


    const [preview, setPreview] = useState<string | null>(null);

    return (
        <FormProvider {...methods}>
            <Box sx={{ background: "#f2f2f2", minHeight: "100vh", p: 2 }}>
                <Paper sx={{}}>
                    <Typography variant="h6" fontWeight="bold" p={2}>
                        PATIENT REGISTRATION
                    </Typography>

                    <form onSubmit={handleSubmit(onSubmit)}>
                        <Grid container>

                            {/* ================= LEFT FORM ================= */}
                            <Grid container sx={{ width: '100%' }}>




                                {/* -------- BASIC DETAILS -------- */}
                                <Box sx={sectionHeader}>Basic Details</Box>
                                <Grid container mt={1} px={1}>



                                    {/* ================= IMAGE SECTION ================= */}
                                    <Grid size={{ xs: 12, md: 2 }}>
                                        <Box
                                            sx={{
                                                // border: "1px solid #ccc",
                                                p: 2,
                                                textAlign: "center",
                                            }}
                                        >
                                            <Box
                                                sx={{
                                                    height: 120,
                                                    border: "1px solid #aaa",
                                                    mb: 2,
                                                    display: "flex",
                                                    alignItems: "center",
                                                    justifyContent: "center",
                                                    background: "#fafafa",
                                                }}
                                            >
                                                {preview ? (
                                                    <img
                                                        src={preview}
                                                        alt="preview"
                                                        style={{ maxHeight: "100%", maxWidth: "100%" }}
                                                    />
                                                ) : (
                                                    "No Image"
                                                )}
                                            </Box>

                                            <Button
                                                variant="contained"
                                                component="label"
                                                fullWidth
                                                sx={{ mb: 1 }}
                                            >
                                                Upload
                                                <input hidden type="file" onChange={handleImage} />
                                            </Button>

                                            <Button variant="outlined" fullWidth>
                                                Capture
                                            </Button>
                                        </Box>
                                    </Grid>
                                    <Grid px={1} container gap={2} size={{ md: 10 }}>
                                        <Grid size={{ xs: 12, md: 3.6 }}>
                                            <Typography variant="caption">First Name</Typography>
                                            <Controller
                                                name="firstName"
                                                control={control}
                                                render={({ field }) => (
                                                    <InputBase {...field} sx={inputStyle} />
                                                )}
                                            />
                                        </Grid>
                                        ``
                                        <Grid size={{ xs: 12, md: 3.6 }}>
                                            <Typography variant="caption">Middle Name</Typography>
                                            <Controller
                                                name="middleName"
                                                control={control}
                                                render={({ field }) => (
                                                    <InputBase {...field} sx={inputStyle} />
                                                )}
                                            />
                                        </Grid>

                                        <Grid size={{ xs: 12, md: 3.6 }}>
                                            <Typography variant="caption">Last Name</Typography>
                                            <Controller
                                                name="lastName"
                                                control={control}
                                                render={({ field }) => (
                                                    <InputBase {...field} sx={inputStyle} />
                                                )}
                                            />
                                        </Grid>

                                        <Grid size={{ xs: 12, md: 3.6 }}>
                                            <Typography variant="caption">Gender</Typography>
                                            <RadioGroup row>
                                                <FormControlLabel value="male" control={<Radio size="small" />} label="Male" />
                                                <FormControlLabel value="female" control={<Radio size="small" />} label="Female" />
                                                <FormControlLabel value="other" control={<Radio size="small" />} label="Other" />
                                            </RadioGroup>
                                        </Grid>

                                        <Grid size={{ xs: 12, md: 3.6 }}>
                                            <Typography variant="caption">DOB</Typography>
                                            <Controller
                                                name="dob"
                                                control={control}
                                                render={({ field }) => (
                                                    <InputBase {...field} sx={inputStyle} />
                                                )}
                                            />
                                        </Grid>

                                        <Grid size={{ xs: 12, md: 1 }}>
                                            <Typography variant="caption">Age</Typography>
                                            <Controller
                                                name="age"
                                                control={control}
                                                render={({ field }) => (
                                                    <InputBase {...field} sx={inputStyle} />
                                                )}
                                            />
                                        </Grid>

                                        <Grid size={{ xs: 12, md: 2.4 }}>
                                            <Typography variant="caption">Blood Group</Typography>
                                            <Select fullWidth size="small" style={{ height: "34px" }}>
                                                <MenuItem>A+</MenuItem>
                                                <MenuItem>B+</MenuItem>
                                                <MenuItem>O+</MenuItem>
                                            </Select>
                                        </Grid>




                                        <Grid size={{ xs: 12, md: 3.6 }}>
                                            <Typography variant="caption">Mobile No.</Typography>
                                            <Controller
                                                name="basicMobile"
                                                control={control}
                                                render={({ field }) => (
                                                    <InputBase {...field} sx={inputStyle} />
                                                )}
                                            />
                                        </Grid>

                                        <Grid size={{ xs: 12, md: 3.6 }}>
                                            <Typography variant="caption">Email</Typography>
                                            <Controller
                                                name="email"
                                                control={control}
                                                render={({ field }) => (
                                                    <InputBase {...field} sx={inputStyle} />
                                                )}
                                            />
                                        </Grid>

                                        <Grid size={{ xs: 12, md: 3.6 }}>
                                            <Typography variant="caption">Mother's Name</Typography>
                                            <Controller
                                                name="motherName"
                                                control={control}
                                                render={({ field }) => (
                                                    <InputBase {...field} sx={inputStyle} />
                                                )}
                                            />
                                        </Grid>
                                        <Grid size={{ xs: 12, md: 3.6 }}>
                                            <Typography variant="caption">Adhar No.</Typography>
                                            <Controller
                                                name="adharNo"
                                                control={control}
                                                render={({ field }) => (
                                                    <InputBase {...field} sx={inputStyle} />
                                                )}
                                            />
                                        </Grid>
                                        <Grid size={{ xs: 12, md: 3.6 }}>
                                            <Typography variant="caption">PAN</Typography>
                                            <Controller
                                                name="panNo"
                                                control={control}
                                                render={({ field }) => (
                                                    <InputBase {...field} sx={inputStyle} />
                                                )}
                                            />
                                        </Grid>
                                        <Grid size={{ xs: 12, md: 3.6 }}>
                                            <Typography variant="caption">Passport No.</Typography>
                                            <Controller
                                                name="passportNo"
                                                control={control}
                                                render={({ field }) => (
                                                    <InputBase {...field} sx={inputStyle} />
                                                )}
                                            />
                                        </Grid>
                                        <Grid size={{ xs: 12, md: 3.6 }}>
                                            <Typography variant="caption">Occupation</Typography>
                                            <Select fullWidth size="small" style={{ height: "34px" }}>
                                                <MenuItem>Education</MenuItem>
                                                <MenuItem>Service</MenuItem>
                                                <MenuItem>Bussiness</MenuItem>
                                            </Select>
                                        </Grid>

                                    </Grid>
                                </Grid>



                                {/* -------- TEMPORARY ADDRESS -------- */}
                                <Box sx={{ ...sectionHeader, mt: 3 }}>
                                    Temporary Address
                                </Box>

                                <Grid container gap={2} px={2} mt={1}>
                                    <Grid size={{ xs: 12, md: 5.9 }}>
                                        <Typography variant="caption">Address Line 1</Typography>
                                        <Controller
                                            name="tempAddressLine1"
                                            control={control}
                                            render={({ field }) => (
                                                <InputBase {...field} sx={inputStyle} />
                                            )}
                                        />
                                    </Grid>
                                    <Grid size={{ xs: 12, md: 5.9 }}>
                                        <Typography variant="caption">Address Line 2</Typography>
                                        <Controller
                                            name="tempAddressLine2"
                                            control={control}
                                            render={({ field }) => (
                                                <InputBase {...field} sx={inputStyle} />
                                            )}
                                        />
                                    </Grid>
                                    <Grid size={{ xs: 12, md: 3.9 }}>
                                        <Typography variant="caption">Country</Typography>
                                        <Select fullWidth size="small" style={{ height: "34px" }}>
                                            {/* <MenuItem value="" disabled>
                                                Select Country
                                            </MenuItem> */}
                                            <MenuItem>India</MenuItem>
                                            <MenuItem>USA</MenuItem>
                                            <MenuItem>UK</MenuItem>
                                        </Select>
                                    </Grid>
                                    <Grid size={{ xs: 12, md: 3.9 }}>
                                        <Typography variant="caption">State</Typography>
                                        <Select fullWidth size="small" style={{ height: "34px" }}>
                                            <MenuItem>Maharashtra</MenuItem>
                                            <MenuItem>Gujarat</MenuItem>
                                            <MenuItem>Udisa</MenuItem>
                                        </Select>
                                    </Grid>
                                    <Grid size={{ xs: 12, md: 3.9 }}>
                                        <Typography variant="caption">District</Typography>
                                        <Select fullWidth size="small" style={{ height: "34px" }}>
                                            <MenuItem>Mumbai</MenuItem>
                                            <MenuItem>Surat</MenuItem>
                                            <MenuItem>Vadodara</MenuItem>
                                        </Select>
                                    </Grid>
                                    <Grid size={{ xs: 12, md: 3.9 }}>
                                        <Typography variant="caption">City</Typography>
                                        {/* <InputBase sx={inputStyle} /> */}
                                        <Select fullWidth size="small" style={{ height: "34px" }}>
                                            <MenuItem>Pune</MenuItem>
                                            <MenuItem>Mumbai</MenuItem>
                                            <MenuItem>Nashik</MenuItem>
                                        </Select>
                                    </Grid>
                                    <Grid size={{ xs: 12, md: 3.9 }}>
                                        <Typography variant="caption">Area</Typography>
                                        {/* <InputBase sx={inputStyle} /> */}
                                        <Select fullWidth size="small" style={{ height: "34px" }}>
                                            <MenuItem>South</MenuItem>
                                            <MenuItem>East</MenuItem>
                                            <MenuItem>West</MenuItem>
                                        </Select>
                                    </Grid>
                                    <Grid size={{ xs: 12, md: 3.9 }}>
                                        <Typography variant="caption">Pin Code</Typography>
                                        <Controller
                                            name="tempPinCode"
                                            control={control}
                                            render={({ field }) => (
                                                <InputBase {...field} sx={inputStyle} />
                                            )}
                                        />
                                    </Grid>
                                    <Grid size={{ xs: 12, md: 3.9 }}>
                                        <Typography variant="caption">Contact No.</Typography>
                                        <Controller
                                            name="tempContactNo"
                                            control={control}
                                            render={({ field }) => (
                                                <InputBase {...field} sx={inputStyle} />
                                            )}
                                        />
                                    </Grid>
                                </Grid>



                                {/* -------- PERMANENT ADDRESS -------- */}
                                <Box sx={{ ...sectionHeader, mt: 3 }}>
                                    Permanent Address
                                </Box>

                                <Grid container gap={2} px={2} mt={1}>
                                    <Grid size={{ xs: 12, md: 5.9 }}>
                                        <Typography variant="caption">Address Line 1</Typography>
                                        <Controller
                                            name="permanentAddressLine1"
                                            control={control}
                                            render={({ field }) => (
                                                <InputBase {...field} sx={inputStyle} />
                                            )}
                                        />
                                    </Grid>
                                    <Grid size={{ xs: 12, md: 5.9 }}>
                                        <Typography variant="caption">Address Line 2</Typography>
                                        <Controller
                                            name="permanentAddressLine2"
                                            control={control}
                                            render={({ field }) => (
                                                <InputBase {...field} sx={inputStyle} />
                                            )}
                                        />
                                    </Grid>
                                    <Grid size={{ xs: 12, md: 3.9 }}>
                                        <Typography variant="caption">Country</Typography>
                                        <Select fullWidth size="small" style={{ height: "34px" }}>
                                            <MenuItem>India</MenuItem>
                                            <MenuItem>USA</MenuItem>
                                            <MenuItem>UK</MenuItem>
                                        </Select>
                                    </Grid>
                                    <Grid size={{ xs: 12, md: 3.9 }}>
                                        <Typography variant="caption">State</Typography>
                                        <Select fullWidth size="small" style={{ height: "34px" }}>
                                            <MenuItem>Maharashtra</MenuItem>
                                            <MenuItem>Gujarat</MenuItem>
                                            <MenuItem>Udisa</MenuItem>
                                        </Select>
                                    </Grid>
                                    <Grid size={{ xs: 12, md: 3.9 }}>
                                        <Typography variant="caption">District</Typography>
                                        <Select fullWidth size="small" style={{ height: "34px" }}>
                                            <MenuItem>Mumbai</MenuItem>
                                            <MenuItem>Surat</MenuItem>
                                            <MenuItem>Vadodara</MenuItem>
                                        </Select>
                                    </Grid>
                                    <Grid size={{ xs: 12, md: 3.9 }}>
                                        <Typography variant="caption">City</Typography>
                                        {/* <InputBase sx={inputStyle} /> */}
                                        <Controller
                                            name="permanentCity"
                                            control={control}
                                            render={({ field }) => (
                                                <Select fullWidth size="small" style={{ height: "34px" }}>
                                                    <MenuItem>Pune</MenuItem>
                                                    <MenuItem>Mumbai</MenuItem>
                                                    <MenuItem>Nashik</MenuItem>
                                                </Select>
                                            )}
                                        />
                                    </Grid>
                                    <Grid size={{ xs: 12, md: 3.9 }}>
                                        <Typography variant="caption">Area</Typography>
                                        {/* <InputBase sx={inputStyle} /> */}
                                        <Controller
                                            name="permanentArea"
                                            control={control}
                                            render={({ field }) => (
                                                <Select fullWidth size="small" style={{ height: "34px" }}
                                                    {...field} 
                                                    onChange={(e) => field.onChange(e.target.value)}
                                                    value={field.value || ""} >
                                                    <MenuItem>South</MenuItem>
                                                    <MenuItem>East</MenuItem>
                                                    <MenuItem>West</MenuItem>
                                                </Select>
                                            )}
                                        />

                                    </Grid>
                                    <Grid size={{ xs: 12, md: 3.9 }}>
                                        <Typography variant="caption">Pin Code</Typography>
                                        <Controller
                                            name="permanentPinCode"
                                            control={control}
                                            render={({ field }) => (
                                                <InputBase {...field} sx={inputStyle} />
                                            )}
                                        />
                                    </Grid>
                                    <Grid size={{ xs: 12, md: 3.9 }}>
                                        <Typography variant="caption">Contact No.</Typography>
                                        <Controller
                                            name="permanentContactNo"
                                            control={control}
                                            render={({ field }) => (
                                                <InputBase {...field} sx={inputStyle} />
                                            )}
                                        />
                                    </Grid>
                                </Grid>

                            </Grid>



                            {/* -------- BUTTONS -------- */}
                            <Grid size={{ xs: 12 }} container gap={2} justifyContent={"flex-end"} textAlign="right" mt={3} p={2} >
                                <Button type="submit" variant="contained" color="success" >
                                    Save
                                </Button>
                                <Button variant="contained" color="primary" >
                                    Create Visit
                                </Button>
                                <Button variant="contained" color="error">
                                    Close
                                </Button>
                            </Grid>
                        </Grid>
                    </form>
                </Paper>
            </Box>
        </FormProvider>
    );
}

export default App;
